import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth, { NextAuthConfig } from "next-auth";
import { getUserByEmail } from "@/data/users";
import { authConfig } from "@/auth.config";
import { jwtDecode } from "jwt-decode";


async function refreshAccessToken(token: Record<string, unknown>) {
    try {
       const res = await fetch(`${process.env.NEXTAUTH_URL}/api/auth/refresh`, {
            headers: {
                Authorization: `Bearer ${token.refreshToken}`,
            },
       });
       const newTokens = await res.json();
       if (!res.ok) {
        throw new Error("Refresh access token failed");
       }
       console.log("In refreshAccessToken - data is", newTokens);

       return {
            ...token,
            accessToken: newTokens.accessToken,
            refreshToken: newTokens.refreshToken ?? token.refreshToken,
       };
    } catch (error) {
        console.error("Error in refreshAccessToken", error);
        return { ...token, error: "RefreshAccessTokenError" };
    }
}



export const {
    handlers: { GET, POST },
    auth,
    signIn,
    signOut,
} = NextAuth({
    ...authConfig as NextAuthConfig,
    providers: [
        CredentialsProvider({
            async authorize(credentials) {
                if (!credentials) return null;

                const email =
                    typeof credentials.email === "string" ? credentials.email : "";
                const password =
                    typeof credentials.password === "string" ? credentials.password : "";

                if (!email || !password) return null;

                const user = getUserByEmail(email);
                if (!user || user.password !== password) return null;

                // const parsedResponse = await res.json();

                // const accessToken = parsedResponse.accessToken
                // const refreshToken = parsedResponse.refreshToken
                // const userInfo = parsedResponse.userInfo // all inside the authorize function 

                // return{
                //     accessToken,
                //     refreshToken,
                //     role : userInfo,
                // }

                return {
                    id: user.email,
                    email: user.email,
                    name: user.email.split("@")[0],
                };
            }
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,

            // If credentials are not stored in DB, request extra OAuth params.
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,

            // If credentials are not stored in DB, request extra OAuth params.
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
    ],
    callbacks: {
        jwt: async ({ token, account, user }) => {
            console.log("In jwt callback - token is", token);

            // First sign-in (credentials, Google, or GitHub)
            if (account && user) {
                console.log(`In jwt callback - User is ${JSON.stringify(user)}`);
                console.log(`In jwt callback - Account is ${JSON.stringify(account)}`);

                return {
                    ...token,
                    accessToken: account.access_token,
                    refreshToken: account.refresh_token,
                    accessTokenExpires: account.expires_at
                        ? account.expires_at * 1000
                        : undefined,
                    email: user.email,
                    name: user.name,
                    picture: user.image,
                    provider: account.provider,
                    user,
                };
            }

            // Keep session stable when there is no custom refresh flow
            if (!token.refreshToken || !token.accessTokenExpires) {
                return token;
            }

            if (Date.now() < (token.accessTokenExpires as number)) {
                console.log("**** returning previous token *****");
                return token;
            }

            // Only attempt refresh for JWT-shaped access tokens from your own API
            const accessToken = token.accessToken as string | undefined;
            if (accessToken && accessToken.split(".").length === 3) {
                try {
                    const decodedToken = jwtDecode(accessToken);
                    console.log("In jwt callback - decodedToken is", decodedToken);
                } catch {
                    return token;
                }

                console.log("**** Update refresh token [TOKEN ROTATION]*****");
                return refreshAccessToken(token);
            }

            return token;
        },

        session: async ({ session, token }) => {
            console.log("In session callback - session is", session);
            console.log("In session callback - token is", token);

            if (token && session.user) {
                session.user.email = (token.email as string) ?? session.user.email;
                session.user.name = (token.name as string) ?? session.user.name;
                session.user.image = (token.picture as string) ?? session.user.image;
                session.accessToken = token.accessToken;
                session.refreshToken = token.refreshToken;
            }
            return session;
        },
    }
});