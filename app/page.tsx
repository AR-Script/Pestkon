import { AuthForm } from "@/components/auth-form"
import { ShieldCheck } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen w-full flex">
      {/* Left Side - Branding & Info */}
      <div className="hidden lg:flex w-1/2 bg-zinc-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern/Gradient */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587354246490-7926ec543bfa?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/40 to-zinc-900/90"></div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2 text-2xl font-bold tracking-tight">
          <div className="p-2 bg-green-500 rounded-lg">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <span>PestKon Admin</span>
        </div>

        {/* Hero Text */}
        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Advanced Pest Management <span className="text-green-400">Simplified.</span>
          </h1>
          <p className="text-lg text-zinc-300 leading-relaxed">
            Manage visits, teams, inventory, and reporting all in one place.
            The complete solution for modern pest control businesses.
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} PestKon Solutions. All rights reserved.
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:hidden mb-8">
            <div className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight mb-2">
              <div className="p-2 bg-green-500 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span>PestKon Admin</span>
            </div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
          </div>

          <AuthForm />
        </div>
      </div>
    </main>
  )
}
