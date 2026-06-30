import { UseActionStateHook } from "./useActionStateHook/UseActionStateHook"
import Checkout from "./useActionStateHook/Checkout"
import reactLogo from "../../../public/logo_dark.svg"

export const HookPage = () => {
  return (
    <>
    <div className="relative h-full w-full overflow-visible">

    <div className="flex justify-center items-center w-full">
      <h1 className="mt-2 flex items-center justify-center gap-2 text-center text-4xl font-bold text-[#61dafb]">
        <span className="text-white text-sm">
          <img src={reactLogo} alt="react logo" className="w-10 h-10" />
        </span>
        <span> React 19 Hooks</span>
      </h1>
    </div>
    {/* useActionState Hook */}
    <UseActionStateHook/>

    <hr className="my-6 w-[95%] border-white" />

    <Checkout />

    </div>
    </>
  )
}
