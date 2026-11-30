import { Link } from "react-router"
// Local imports
import RegisterForm from "@/components/auth/RegisterForm"
import { siteConfig } from "@/config/site"
import { Icons } from "@/components/icons"

const Register = () => {
  return (
    <div className="flex min-h-screen min-w-screen items-center justify-center px-4">
      <Link
        to="/"
        className="fixed top-6 left-8 text-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo className="size-7" aria-hidden="true" />
        <span className="font-bold">{siteConfig.name}</span>
        <span className="sr-only">Furniture Shop</span>
      </Link>

      <RegisterForm />
    </div>
  )
}

export default Register
