"use server";

import { signIn, signOut } from "@/components/auth/auth";

export async function doSocialLogin(formData: FormData) {
    const action = formData.get("action");
    if (!action || typeof action !== "string") return;

    await signIn(action, { redirectTo: "/products" });
}

export async function doLogout() {
    await signOut({ redirectTo: "/login" });
}

export async function doCredentialsLogin(formData: FormData) {
    const email = formData.get("email");
    const password = formData.get("password");

    if (typeof email !== "string" || typeof password !== "string") {
        return { error: "Invalid form data" };
    }

    try {
        const response = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (response?.error) {
            return { error: response.error };
        }

        return { success: true };
    } catch (error) {
        console.log("error:", error);
        return { error: "Login failed" };
    }
}