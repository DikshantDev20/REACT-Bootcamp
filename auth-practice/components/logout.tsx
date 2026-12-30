"use client"

import { doLogout } from "@/app/actions"
import { Button } from "./ui/button"

const Logout = () => {
  return (
    <>
      <form
        action={async () => {
          sessionStorage.removeItem("userEmail");
          await doLogout();
        }}
      >
        <Button
          className="h-[5vh] text-2xl font-bold uppercase w-[10vw] cursor-pointer rounded-full bg-red-500 text-white hover:bg-red-600"
          type="submit"
        >
          Logout
        </Button>
      </form>
    </>
  )
}

export default Logout
