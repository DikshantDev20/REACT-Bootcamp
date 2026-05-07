"use client";

import { useRouter } from "next/navigation";

export default function RegistrationForm() {
    const router = useRouter();

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        try{
            const formData = new FormData(event.currentTarget);
            const name = formData.get("name") as string;
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;
         
             const response = await fetch(`/api/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });
            // if(!response.ok){
            //     throw new Error("Failed to register");
            // }
            response.status === 201 && router.push("/login");
        }
        catch(error){
            console.error(error);
        }
    }
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-center text-2xl font-semibold">Sign Up</h2>

        <form
        onSubmit={handleSubmit}
        className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Signup
          </button>

          <p className="text-center text-sm">
            Already have an account? <a href="/login">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
}