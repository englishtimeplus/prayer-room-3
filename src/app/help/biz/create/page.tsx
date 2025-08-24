import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function BizPage() {
  return (
    <div>
      <h1>Hi, how can we help?</h1>
      <p>
        We&apos;re here to help you with any questions or concerns you may have.
        Please use the form below to contact us.
      </p>
      <div className="absolute flex items-center gap-2">
        <Input type="text" placeholder="email address" />
        <Input type="text" placeholder="name" />
        <Input type="text" placeholder="subject" />
        <Textarea placeholder="message" className="w-full" />
        <p>
          By submitting this form, you agree to receive marketing related
          electronic communications from Meta, including news, events, updates
          and promotional emails. You may withdraw your consent and unsubscribe
          from these at any time, for example, by clicking the unsubscribe link
          included in our emails. For more information about how Meta handles
          your data, please read our Data Policy.
        </p>
        <Button type="submit">Submit</Button>
      </div>
    </div>
  );
}
