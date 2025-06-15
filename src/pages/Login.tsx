
import { LoginForm } from "@/components/auth/LoginForm";

const Login = () => (
  <div className="flex items-center justify-center min-h-[70vh]">
    <div className="w-full max-w-md bg-card shadow rounded-lg p-8">
      <h2 className="text-xl font-bold mb-6 text-center">Sign in to your account</h2>
      <LoginForm />
    </div>
  </div>
);

export default Login;
