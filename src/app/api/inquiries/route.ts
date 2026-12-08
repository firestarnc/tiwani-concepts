import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { resend } from "@/lib/resend";

interface InquiryPayload {
  fullName: string;
  phoneOrWhatsapp: string;
  email?: string;
  projectType: string;
  regionOrArea?: string;
  estimatedBudget?: string;
  message: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    const fullName = body.fullName?.trim() ?? "";
    const phoneOrWhatsapp = body.phoneOrWhatsapp?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const projectType = body.projectType?.trim() ?? "";
    const regionOrArea = body.regionOrArea?.trim() ?? "";
    const estimatedBudget = body.estimatedBudget?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!fullName || !phoneOrWhatsapp || !projectType || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, phone/WhatsApp, project type, and project brief." },
        { status: 400 }
      );
    }

    // 1. Optional Supabase persistence when environment keys are present
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error: dbError } = await supabase.from("inquiries").insert({
        full_name: fullName,
        phone_whatsapp: phoneOrWhatsapp,
        email: email || null,
        project_type: projectType,
        location_area: regionOrArea || null,
        estimated_budget: estimatedBudget || null,
        message,
        status: "New",
      });

      if (dbError) {
        console.error("Supabase inquiry insert error:", dbError.message);
      }
    }

    // 2. Send email via Resend
    if (!resend) {
      return NextResponse.json(
        { error: "Email service is not configured yet. Add RESEND_API_KEY to .env.local." },
        { status: 500 }
      );
    }

    const toEmail = process.env.INQUIRY_TO_EMAIL || "info@tiwaniconcepts.com";
    const fromEmail = process.env.INQUIRY_FROM_EMAIL || "Tiwani Concepts <onboarding@resend.dev>";

    const safeName = escapeHtml(fullName);
    const safePhone = escapeHtml(phoneOrWhatsapp);
    const safeEmail = escapeHtml(email || "Not provided");
    const safeType = escapeHtml(projectType);
    const safeRegion = escapeHtml(regionOrArea || "Not specified");
    const safeBudget = escapeHtml(estimatedBudget || "Not specified");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { error: sendError } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email || undefined,
      subject: `New Project Consultation: ${safeType} — ${safeName}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0B0F14; max-width: 600px;">
          <h2 style="margin-bottom: 12px;">New Consultation Request — Tiwani Concepts</h2>
          <p><strong>Client Name:</strong> ${safeName}</p>
          <p><strong>Phone / WhatsApp:</strong> ${safePhone}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Project Type:</strong> ${safeType}</p>
          <p><strong>City / Region / Corridor:</strong> ${safeRegion}</p>
          <p><strong>Estimated Budget Range:</strong> ${safeBudget}</p>
          <hr style="border: none; border-top: 1px solid #EAE7E0; margin: 16px 0;" />
          <p><strong>Project Brief:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (sendError) {
      console.error("Resend error:", sendError);
      return NextResponse.json(
        { error: "Could not send your inquiry right now. Please try again shortly." },
        { status: 502 }
      );
    }

    // Send confirmation copy if the visitor supplied a valid-looking email
    if (email && email.includes("@")) {
      await resend.emails.send({
        from: fromEmail,
        to: [email],
        subject: "We received your inquiry — Tiwani Concepts",
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0B0F14; max-width: 600px;">
            <h2 style="margin-bottom: 12px;">Thank you, ${safeName}</h2>
            <p>We have received your <strong>${safeType}</strong> inquiry for Tiwani Concepts.</p>
            <p>Our team reviews project briefs and responds within 24 hours to coordinate next steps, site assessments, or virtual consultations.</p>
            <p style="margin-top: 20px; color: #64748B; font-size: 13px;">Tiwani Concepts • Service-Area Operations (No public walk-in storefront address)</p>
          </div>
        `,
      });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Inquiry route failure:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}