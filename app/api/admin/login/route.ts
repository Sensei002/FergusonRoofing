import { compare } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSession } from "@/lib/auth";

const schema = z.object({
  email: z.string().email().max(240),
  password: z.string().min(1).max(200)
});

export async function POST(request: NextRequest) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });

    const configuredEmail = process.env.ADMIN_EMAIL;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    if (!configuredEmail || !passwordHash || !process.env.ADMIN_SESSION_SECRET) {
      return NextResponse.json({ error: "Admin sign-in has not been configured. Add the required environment variables." }, { status: 503 });
    }

    const emailMatches = parsed.data.email.toLowerCase() === configuredEmail.toLowerCase();
    const passwordMatches = await compare(parsed.data.password, passwordHash);
    if (!emailMatches || !passwordMatches) {
      return NextResponse.json({ error: "The email or password is incorrect." }, { status: 401 });
    }

    await createAdminSession(configuredEmail);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Sign-in could not be completed. Check the server configuration." }, { status: 500 });
  }
}
