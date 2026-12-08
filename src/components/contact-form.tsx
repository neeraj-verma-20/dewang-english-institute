import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { WHATSAPP_NUMBER } from "@/components/whatsapp-button";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  return (
    <form
      className="card-soft grid gap-4 p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const email = String(fd.get("email") ?? "");
        const message = String(fd.get("message") ?? "").trim();
        if (!/^\S+@\S+\.\S+$/.test(email) || message.length < 5) {
          toast.error("Please enter a valid email and a short message.");
          return;
        }
        setSending(true);
        const body = encodeURIComponent(`English class enquiry from ${fd.get("name") ?? ""}\n\n${message}\n\nReply to: ${email}`);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${body}`, "_blank", "noopener,noreferrer");
        setTimeout(() => setSending(false), 800);
        form.reset();
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2"><Label htmlFor="name">Name</Label><Input id="name" name="name" required maxLength={100} /></div>
        <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required maxLength={255} /></div>
      </div>
      <div className="grid gap-2"><Label htmlFor="message">Message</Label><Textarea id="message" name="message" rows={4} required maxLength={1000} /></div>
      <Button type="submit" variant="hero" size="xl" disabled={sending} className="justify-self-start">Send on WhatsApp</Button>
    </form>
  );
}
