"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contactInfo";

const whatsappHref = whatsappLink(
  "Hello Shri Balaji Transport, I need transport enquiry.",
);

export default function WhatsAppFloatButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="whatsapp-float-button print:hidden fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
