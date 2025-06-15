
import { FileText } from "lucide-react";
import { EmailList } from "@/components/emails/EmailList";

const Emails = () => (
  <div>
    <h1 className="text-2xl font-bold mb-5 flex items-center gap-2">
      <FileText className="w-6 h-6" /> Your Email Conversations
    </h1>
    <EmailList />
  </div>
);

export default Emails;
