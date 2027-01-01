export const contactInfo = {
  phone: "+91 9056762686",
  phoneE164: "+919056762686",
  whatsapp: "https://wa.me/919056762686",
  whatsappMessage:
    "Hello Shri Balaji Transport, I would like to discuss a shipment enquiry.",
  email: "info@shribalajitransport.com",
  address: "Plot No. 89/90, Industrial Area Phase-1, Panchkula, Haryana - 134113",
  hours: "Mon - Sat: 9:00 AM to 8:00 PM",
  support: "24x7 Customer Support",
  website: "https://shribalajitransport.in",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://shribalajitransport.in",
  gst: "GST REGISTERED",
  iso: "ISO 9001",
};

export const whatsappLink = (message = contactInfo.whatsappMessage) =>
  `${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;

export const telHref = contactInfo.phoneE164;

export const mailHref = `mailto:${contactInfo.email}`;
