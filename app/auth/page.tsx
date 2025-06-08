import { AuthForm } from "@/components/auth-form"

export default function AuthPage() {
  return (
    <div className="max-w-md mx-auto py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Sign In or Create an Account</h1>
      <AuthForm />
    </div>
  )
}
