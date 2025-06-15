
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

const plans = [
  { name: "Free", price: "$0/mo", features: ["Limited emails", "Basic API limit"], current: false },
  { name: "Pro", price: "$19/mo", features: ["Unlimited emails", "Full API access", "Premium support"], current: true },
];

const Billing = () => (
  <div>
    <h1 className="text-2xl font-bold mb-5 flex items-center gap-2">
      <Settings className="h-6 w-6" /> Subscription & Billing
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
      {plans.map(plan => (
        <Card key={plan.name} className={`p-8 ${plan.current ? "border-primary shadow-xl" : ""}`}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold">{plan.name}</h2>
              <div className="text-2xl font-semibold mb-2">{plan.price}</div>
            </div>
            {plan.current && (
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Current Plan</span>
            )}
          </div>
          <ul className="mb-6 text-sm list-disc pl-6 text-muted-foreground">
            {plan.features.map(f => <li key={f}>{f}</li>)}
          </ul>
          <Button disabled={plan.current} variant="default" className="w-full">
            {plan.current ? "Active" : "Upgrade"}
          </Button>
        </Card>
      ))}
    </div>
    <div className="mt-10 text-sm text-muted-foreground">
      Need a custom plan? <a href="mailto:support@example.com" className="underline">Contact us</a>
    </div>
  </div>
);

export default Billing;
