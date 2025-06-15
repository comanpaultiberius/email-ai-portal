
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";

const emails = [
  {
    id: "1",
    subject: "Welcome to AI Email Agent",
    from: "support@example.com",
    date: "2025-06-10",
    preview: "Hi! Thanks for trying out our email agent. Let us know if you have questions."
  },
  {
    id: "2",
    subject: "Your daily summary",
    from: "agent@ai.email",
    date: "2025-06-12",
    preview: "Here’s what you missed today. You received 4 emails and sent 2."
  },
  {
    id: "3",
    subject: "Subscription Reminder",
    from: "billing@ai.email",
    date: "2025-06-15",
    preview: "Your Pro subscription renews soon. Want to upgrade or cancel? Click here!"
  }
];

export function EmailList() {
  return (
    <div className="space-y-4 max-w-3xl">
      {emails.map(email => (
        <Card
          key={email.id}
          className="p-5 border cursor-pointer hover:ring-2 hover:ring-primary/60 transition"
        >
          <Link to={`/emails/${email.id}`} className="block space-y-2">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{email.subject}</div>
              <div className="text-xs text-muted-foreground">{email.date}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-muted-foreground">{email.from}</div>
              <div className="truncate text-ellipsis text-xs flex-1">{email.preview}</div>
            </div>
          </Link>
        </Card>
      ))}
    </div>
  );
}
