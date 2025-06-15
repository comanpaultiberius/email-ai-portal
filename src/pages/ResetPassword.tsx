
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

const ResetPassword = () => (
  <div className="flex items-center justify-center min-h-[70vh]">
    <div className="w-full max-w-md bg-card shadow rounded-lg p-8">
      <h2 className="text-xl font-bold mb-6 text-center">Reset Password</h2>
      <ResetPasswordForm />
    </div>
  </div>
);

export default ResetPassword;
