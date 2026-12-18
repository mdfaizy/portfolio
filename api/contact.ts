import { z } from "zod";

const payloadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(2000),
  honeypot: z.string().optional(),
});

interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (data: unknown) => void;
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse,
): Promise<void> {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const parsed = payloadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check all required fields and try again." });
    return;
  }

  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    res.status(200).json({ message: "Message received." });
    return;
  }

  const { name, email, subject, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "mdgmfaizy@gmail.com";

  try {
    if (resendApiKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        res.status(502).json({
          error: "Email provider rejected the request. Please email mdgmfaizy@gmail.com directly.",
        });
        return;
      }

      res.status(200).json({ message: "Thank you! Your message has been delivered." });
      return;
    }

    if (web3FormsKey) {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });

      if (!response.ok) {
        res.status(502).json({
          error: "Form service could not deliver the message. Please email mdgmfaizy@gmail.com directly.",
        });
        return;
      }

      res.status(200).json({ message: "Thank you! Your message has been delivered." });
      return;
    }

    res.status(503).json({
      error:
        "Contact API email credentials are not configured on this environment. Please email mdgmfaizy@gmail.com directly.",
    });
  } catch {
    res.status(500).json({
      error: "Unexpected server error while sending message. Please email mdgmfaizy@gmail.com directly.",
    });
  }
}
