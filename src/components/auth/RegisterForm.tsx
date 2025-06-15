
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function RegisterForm() {
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1400); // Demo effect
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <Input type="email" placeholder="Email" required className="w-full" />
      <Input type="password" placeholder="Password" required className="w-full" />
      <Input type="password" placeholder="Confirm Password" required className="w-full" />
      <Button className="w-full" type="submit" disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </Button>
      <div className="text-xs text-muted-foreground text-center mt-2">
        Already have an account? <Link to="/login" className="underline">Sign in</Link>
      </div>
    </form>
  );
}
