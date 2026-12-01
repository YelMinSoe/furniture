// Local imports
import { Link } from "react-router"
import { Icons } from "@/components/icons"
import Banner from "@/data/images/house.webp"
import { siteConfig } from "@/config/site"
import { LoginForm } from "@/components/auth/LoginForm"

const Login = () => {
  return (
    <div className="relative">
      <Link
        to="#"
        className="fixed top-6 left-8 text-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo className="size-7" aria-hidden="true" />
        <span className="font-bold">{siteConfig.name}</span>
        <span className="sr-only">Furniture Shop</span>
      </Link>
      <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <div className="flex w-full items-center justify-center">
          <LoginForm />
        </div>
        <div className="relative hidden lg:block">
          <img
            src={Banner}
            alt="Furniture Shop"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </main>
    </div>
  )
}

export default Login
