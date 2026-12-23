import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { leads } from "@/db/schema";
import { getDatabase } from "@/lib/db";
import { getEntry } from "@/lib/content";

const schema = z.object({
  name: z.string().trim().min(2).max(180),
  email: z.string().trim().email().max(240),
  phone: z.string().trim().min(7).max(80),
  propertyType: z.string().max(80).optional(),
  service: z.string().trim().min(2).max(120),
  zipCode: z.string().max(20).optional(),
  contactMethod: z.string().max(40).optional(),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(300).optional()
});

export async function POST(request: NextRequest) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Please review the form and complete the required fields." }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ success: true });

    const database = getDatabase();
    if (!database) return NextResponse.json({ error: "The enquiry form is temporarily unavailable. Please call (603) 399-4470." }, { status: 503 });

    const input = parsed.data;
    const [lead] = await database.insert(leads).values({
      name: input.name,
      email: input.email,
      phone: input.phone,
      propertyType: input.propertyType || null,
      service: input.service,
      zipCode: input.zipCode || null,
      contactMethod: input.contactMethod || null,
      message: input.message
    }).returning({ id: leads.id });

    let notificationSent = false;
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (apiKey && from) {
      try {
        const businessSettings = await getEntry("site_settings", "business");
        const settingsEmail = String(businessSettings?.data.leadNotificationEmail ?? businessSettings?.data.email ?? "TJ@FergusonRoof.com");
        const notificationRecipient = process.env.LEAD_NOTIFICATION_EMAIL || settingsEmail;
        const notification = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            from,
            to: [notificationRecipient],
            reply_to: input.email,
            subject: "New roofing enquiry — " + input.service,
            text: [
              "A new estimate request was submitted on the Ferguson Roofing website.",
              "",
              "Name: " + input.name,
              "Email: " + input.email,
              "Phone: " + input.phone,
              "Property: " + (input.propertyType || "Not specified"),
              "Service: " + input.service,
              "ZIP: " + (input.zipCode || "Not provided"),
              "Preferred contact: " + (input.contactMethod || "Not specified"),
              "",
              input.message,
              "",
              "Lead reference: " + lead.id
            ].join("\n")
          })
        });
        notificationSent = notification.ok;
      } catch {
        notificationSent = false;
      }
    }

    return NextResponse.json({ success: true, notificationSent }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your request. Please call (603) 399-4470." }, { status: 500 });
  }
}
