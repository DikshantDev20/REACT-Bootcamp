import { auth } from "@/components/auth/auth"
import Logout from "@/components/logout";
import { PersistSessionEmail } from "@/components/persist-session-email";
import Image from "next/image";
import { redirect } from "next/navigation";

 
export default async function Page() {
  const session = await auth();

  if(!session?.user) redirect("/login");
  return (
<>
<PersistSessionEmail email={session?.user?.email} />
<h1 className="text-3xl w-full text-center mx-auto mt-10 font-bold text-green-500">
  Welcome to home page {session?.user?.name} !
</h1>
<p className="mt-2 text-center text-slate-600">{session?.user?.email}</p>

<div className="w-full text-center mx-auto mt-5 flex justify-center items-center h-30">
<Image src={session?.user?.image || ""} alt="user image" width={100} height={100} className="rounded-full" />
</div>

<div className="w-full text-center mx-auto mt-5">
  <Logout />
</div>
</>
  )
}
