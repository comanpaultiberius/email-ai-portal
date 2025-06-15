
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { EmailPreview } from "@/components/emails/EmailPreview";
import { ArrowDown, ArrowUp } from "lucide-react";

const emails = [
  {
    id: "1",
    subject: "Welcome to AI Email Agent",
    html: "<div style='padding:2em'><h2>Hello!</h2><p>Thanks for trying out our email agent.<br><b>Let us know if you have questions.</b></p></div>"
  },
  {
    id: "2",
    subject: "Your daily summary",
    html: "<div style='padding:2em'><h2>Daily Summary</h2><ul><li>You received 4 emails</li><li>You sent 2 replies</li></ul></div>"
  },
  {
    id: "3",
    subject: "Subscription Reminder",
    html: "<div style='padding:2em'><h2>Subscription Renewal Notice</h2><p>Your Pro subscription will renew soon.<br><a href='/billing'>Manage billing</a></p></div>"
  }
];

export default function EmailDetail() {
  const { id } = useParams<{ id: string }>();
  const idx = emails.findIndex(e => e.id === id);
  const email = idx !== -1 ? emails[idx] : null;

  if (!email) return (
    <div className="max-w-2xl">
      <Card className="p-8 mb-6">Email not found.</Card>
      <Link to="/emails" className="underline text-primary">Back to emails</Link>
    </div>
  );

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-3">
        <Link to="/emails" className="text-sm underline text-primary">&larr; Back</Link>
        <div className="flex gap-2">
          {idx > 0 && (
            <Link to={`/emails/${emails[idx-1].id}`} className="p-2 hover:bg-muted rounded">
              <ArrowUp size={16} />
            </Link>
          )}
          {idx < emails.length - 1 && (
            <Link to={`/emails/${emails[idx+1].id}`} className="p-2 hover:bg-muted rounded">
              <ArrowDown size={16} />
            </Link>
          )}
        </div>
      </div>
      <Card className="p-0 overflow-hidden mb-4">
        <div className="bg-muted/80 px-6 py-4 border-b">
          <div className="font-semibold text-lg">{email.subject}</div>
        </div>
        <EmailPreview html={email.html} />
      </Card>
    </div>
  );
}
