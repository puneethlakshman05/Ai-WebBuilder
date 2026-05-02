import { useLocation, useParams } from "react-router-dom"
import { AuthView } from "@daveyplate/better-auth-ui"

export default function AuthPage() {
  const { pathname } = useLocation()
  const authName = pathname.replace("/auth", "") || "/signin"

  return (
    <div className="min-h-screen flex flex-col">
    <main className="p-6 flex flex-1 justify-center items-center ">
      <AuthView pathname={authName} classNames={{base: 'bg-black/10 ring ring-indido-900'}}/>
    </main>
    </div>
  )
}