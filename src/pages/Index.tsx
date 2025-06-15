
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mail, Key, ChartBar, Settings } from "lucide-react";

const cards = [
  {
    label: "Subscription",
    icon: <Settings className="text-primary" size={28} />,
    desc: "Manage your plan and billing.",
    to: "/billing",
  },
  {
    label: "API Usage",
    icon: <ChartBar className="text-primary" size={28} />,
    desc: "Monitor how much of your quota you've used.",
    to: "/usage",
  },
  {
    label: "Rate Limit",
    icon: <Key className="text-primary" size={28} />,
    desc: "Check your current API call limits.",
    to: "/rate-limit",
  },
  {
    label: "Emails",
    icon: <Mail className="text-primary" size={28} />,
    desc: "Access your incoming and outgoing agent emails.",
    to: "/emails",
  },
];

const Index = () => (
  <div className="max-w-7xl mx-auto">
    <div className="mb-14 mt-8">
      <h1 className="text-4xl font-bold mb-3">Welcome to Your AI Email Agent Platform</h1>
      <p className="text-muted-foreground text-lg mb-4">
        Manage your subscription, monitor API usage, and view emails all in one elegant dashboard.
      </p>
      <Button asChild size="lg" className="px-8 py-5 mt-4 text-lg font-semibold shadow">
        <Link to="/billing">Manage Subscription</Link>
      </Button>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {cards.map(card => (
        <Link key={card.label} to={card.to} className="rounded-xl border bg-card p-7 shadow hover:ring-2 hover:ring-primary/40 transition flex flex-col items-center">
          {card.icon}
          <div className="mt-3 font-bold">{card.label}</div>
          <div className="text-muted-foreground text-[14px] mt-2">{card.desc}</div>
        </Link>
      ))}
    </div>
    <div className="mt-24">
      <div className="text-center text-muted-foreground text-xs">
        &copy; {new Date().getFullYear()} AI Email Agent Platform. All rights reserved.
      </div>
    </div>
  </div>
);

export default Index;
