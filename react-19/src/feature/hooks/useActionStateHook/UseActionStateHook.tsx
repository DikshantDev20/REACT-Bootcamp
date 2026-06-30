import { useActionState } from "react";
import { HookNotesPanel } from "../HookNotesPanel";

type LoginState = {
  data: {
    role: string;
    email: string;
    access_token: string;
    refresh_token: string;
    message: string;
  } | null;
  error: string | null;
};

export const UseActionStateHook = () => {
  const [user, submitAction, isPending] = useActionState(loginSubmit, {
    data: null,
    error: null,
  });

  async function loginSubmit(
    _prevState: LoginState,
    formData: FormData,
  ): Promise<LoginState> {
    const userEmail = formData.get("email");
    const userPassword = formData.get("password");

    if (userEmail === "dikshant@gmail.com" && userPassword === "123123") {
      return {
        data: {
          role: "admin",
          email: "dikshant@gmail.com",
          access_token: "losbdvoindoivnoinvodnv",
          refresh_token: "libisdbviubdbv",
          message: "Login Successfully",
        },
        error: null,
      };
    }

    return {
      data: null,
      error: "Invalid email or password",
    };
  }

  return (
    <section className="mt-4 px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#3b82f6]">
            1) useActionState Hook
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-white">
            useActionState() is a React 19 hook designed for form actions. It
            lets us associate state with an action function, where the action
            returns the next state after a form submission. Before React 19, we
            typically managed loading, success, and error states manually using
            multiple useState hooks and an onSubmit handler. useActionState()
            reduces boilerplate by making the form submission flow more
            declarative and integrating naturally with React&apos;s Actions API.
          </p>

          <div>
            <h4 className="mb-2 font-semibold text-white">Parameters</h4>
            <ul className="ml-5 list-disc space-y-2 text-sm text-white">
              <li>
                <span className="font-semibold">reducerAction:</span> The
                function to be called when the Action is triggered. When called,
                it receives the previous state (initially the{" "}
                <code className="text-[#61dafb]">initialState</code> you
                provided, then its previous return value) as its first argument,
                followed by the{" "}
                <code className="text-[#61dafb]">actionPayload</code> passed to{" "}
                <code className="text-[#61dafb]">dispatchAction</code>.
              </li>
              <li>
                <span className="font-semibold">initialState:</span> The value
                you want the state to be initially. React ignores this argument
                after{" "}
                <code className="text-[#61dafb]">dispatchAction</code> is
                invoked for the first time.
              </li>
              <li>
                <span className="font-semibold">optional permalink:</span> A
                string containing the unique page URL that this form modifies.
              </li>
            </ul>

            <p className="mt-3 text-sm text-white">
              For use on pages with React Server Components with progressive
              enhancement.
            </p>
            <p className="mt-2 text-sm text-white">
              If <span className="font-semibold">reducerAction</span> is a
              Server Function and the form is submitted before the JavaScript
              bundle loads, the browser will navigate to the specified{" "}
              <span className="font-semibold">permalink</span> URL rather than
              the current page&apos;s URL.
            </p>
          </div>
        </div>

        {/* Right column — shared Returns / Notes panel */}
        <HookNotesPanel
          returns={
            <>
              <p>
                <span className="font-semibold">useActionState</span> returns an
                array with exactly three values:
              </p>
              <ol className="ml-5 list-decimal space-y-2">
                <li>
                  The current state. During the first render, it will match the{" "}
                  <code className="text-[#61dafb]">initialState</code> you
                  passed. After{" "}
                  <code className="text-[#61dafb]">dispatchAction</code> is
                  invoked, it will match the value returned by the{" "}
                  <code className="text-[#61dafb]">reducerAction</code>.
                </li>
                <li>
                  A <span className="font-semibold">dispatchAction</span>{" "}
                  function that you call inside Actions.
                </li>
                <li>
                  The <span className="font-semibold">isPending</span> flag that
                  tells you if any dispatched Actions for this Hook are pending.
                </li>
              </ol>
            </>
          }
          notes={
            <ul className="ml-5 list-disc space-y-2">
              <li>
                <span className="font-semibold">useActionState</span> is
                intended for use on pages that leverage React Server Components
                with progressive enhancement.
              </li>
              <li>
                When paired with a Server Function and used before hydration, the{" "}
                <span className="font-semibold">permalink</span> helps control
                the landing page after a submission.
              </li>
              <li>
                This hook simplifies the lifecycle of form state, handling
                pending, success, and error cases more declaratively than
                previous approaches that required manual state management.
              </li>
            </ul>
          }
        />
      </div>

      {/* Login Form */}
      <div className="mt-8 w-full max-w-sm rounded-sm border border-white p-4">
        <h3 className="mb-3 text-center text-base font-semibold text-white">
          Login Form
        </h3>

        <form action={submitAction} className="space-y-3">
          <div className="flex items-center gap-3">
            <label htmlFor="email" className="w-20 text-sm text-white">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-white bg-transparent px-2 py-1 text-xs text-white placeholder:text-gray-400 focus:border-2 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="password" className="w-20 text-sm text-white">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="flex-1 border border-white bg-transparent px-2 py-1 text-xs text-white placeholder:text-gray-400 focus:border-2 focus:outline-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={isPending}
              className="cursor-pointer rounded-sm bg-[#22c55e] px-4 py-1.5 text-sm font-extrabold uppercase text-white transition-colors hover:bg-[#16a34a] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPending ? "Logging in..." : "Login"}
            </button>
          </div>

          {user?.error && (
            <p className="text-sm text-red-400">{user.error}</p>
          )}
          {user?.data && (
            <p className="text-sm text-[#22c55e]">{user.data.message}</p>
          )}
        </form>
      </div>
    </section>
  );
};
