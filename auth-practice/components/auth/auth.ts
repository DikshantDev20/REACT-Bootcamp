import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth, { NextAuthConfig } from "next-auth";
import { getUserByEmail } from "@/data/users";
import { authConfig } from "@/auth.config";
import { jwtDecode } from "jwt-decode";


async function refreshAccessToken(token){
    try{
       const res  = await fetch(`${process.env.NEXTAUTH_URL}/api/auth/refresh`, {
            headers:{
                'Authorization': `Bearer ${token.refreshToken}`,
            }        
       })
       const newTokens = await res.json();
       if(!res.ok){
        throw new Error('Refresh access token failed');
       }
       console.log('In refreshAccessToken - data is', newTokens);

       return(
            ...token,
            accessToken : newTokens.accessToken,
            refreshToken : newTokens.refreshToken ?? token.refreshToken,
       )
    }
    catch(error){
        console.error('Error in refreshAccessToken', error);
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
    callbacks:{
        jwt: async ({ token,account, user })=> {
            console.log('In jwt callback - token is', token);

            if (token.accessToken){
                const decodedToken = jwtDecode(token.accessToken as string);
                console.log('In jwt callback - decodedToken is', decodedToken);

                token.accessTokenExpires = (decodedToken as { exp: number })?.exp * 1000;  //Extract expiration time
            }   

            if(account && user){
                console.log(`In jwt callback - User is ${JSON.stringify(user)}`);
                console.log(`In jwt callback - Account is ${JSON.stringify(account)}`);

                return{
                    ...token,
                    accessToken : account.accessToken,
                    refreshToken : account.refreshToken,
                    user,
                }
            }

            console.log("**** Access token expires on **** | 1722261456000 | new Date('2024-07-25T10:37:36.000Z')", 
                token.accessTokenExpires, new Date(token.accessTokenExpires as number));

                if(Date.now() < (token.accessTokenExpires as number)){
                   console.log("**** returning previous token *****");  //it check the existing token time is expire not not with the current time 

                   return token;
                }


                console.log("**** Update refresh token [TOKEN ROTATION]*****");



            return refreshAccessToken(token);

        },

        session : async ({ session, token })=> {
            console.log('In session callback - session is', session);
            console.log('In session callback - token is', token);

          if(token){
            session.accessToken = token.accessToken;
            session.refreshToken = token.refreshToken;
          }
          return session;
        }
    }
});