
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function ResetPasswordForm() {
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 1200);
  }

  return sent ? (
    <div className="text-center py-8">
      <div className="text-lg mb-3">Check your inbox for reset instructions.</div>
      <Link to="/login" className="underline text-primary">Back to login</Link>
    </div>
  ) : (
    <form className="space-y-5" onSubmit={onSubmit}>
      <Input type="email" placeholder="Email address" required className="w-full" />
      <Button className="w-full" type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Reset Link"}
      </Button>
      <div className="text-xs text-muted-foreground text-center mt-2">
        <Link to="/login" className="underline">Back to login</Link>
      </div>
    </form>
  );
}
