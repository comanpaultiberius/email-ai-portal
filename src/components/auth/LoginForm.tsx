
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function LoginForm() {
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1200); // Demo effect
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <Input type="email" placeholder="Email" required className="w-full" />
      <Input type="password" placeholder="Password" required className="w-full" />
      <div className="flex justify-between">
        <Link to="/reset" className="text-xs underline text-muted-foreground">Forgot password?</Link>
        <Link to="/register" className="text-xs underline text-muted-foreground">Register</Link>
      </div>
      <Button className="w-full" type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  );
}
