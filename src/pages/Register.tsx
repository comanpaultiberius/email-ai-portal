
import { RegisterForm } from "@/components/auth/RegisterForm";

const Register = () => (
  <div className="flex items-center justify-center min-h-[70vh]">
    <div className="w-full max-w-md bg-card shadow rounded-lg p-8">
      <h2 className="text-xl font-bold mb-6 text-center">Create your account</h2>
      <RegisterForm />
    </div>
  </div>
);

export default Register;
