import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">REAM</h1>
          <p className="text-muted-foreground">Refugee Entrepreneurs Association Melkadida</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
