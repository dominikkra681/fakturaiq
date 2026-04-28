import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Resend } from "resend";

// ═══ WALIDACJA ═══
const WaitlistSchema = z.object({
  email: z.string().email("Nieprawidłowy email."),
  nip: z
    .string()
    .regex(/^\d{10}$/, "NIP musi mieć 10 cyfr.")
    .nullable()
    .optional(),
  invoices_per_month: z.enum(["1–10", "11–50", "51–200", "200+"], {
    errorMap: () => ({ message: "Wybierz przedział faktur." }),
  }),
  source: z.string().optional(),
});

// ═══ HANDLER ═══
export async function POST(req: NextRequest) {
  try {
    // 1. Parsowanie i walidacja
    const body = await req.json();
    const parsed = WaitlistSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Nieprawidłowe dane." },
        { status: 400 }
      );
    }

    const { email, nip, invoices_per_month, source } = parsed.data;

    // 2. Zapis do Supabase
    const supabase = createServerSupabaseClient();
    const { error: dbError } = await supabase.from("waitlist").insert({
      email,
      nip: nip || null,
      invoices_per_month,
      source: source || "landing",
    });

    if (dbError) {
      // Duplikat email (unique constraint)
      if (dbError.code === "23505") {
        return NextResponse.json(
          { error: "Ten email jest już na liście. Damy znać, gdy beta będzie gotowa." },
          { status: 409 }
        );
      }
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Nie udało się zapisać. Spróbuj za chwilę." },
        { status: 500 }
      );
    }

    // 3. Email potwierdzający (best-effort — nie blokujemy odpowiedzi)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        await resend.emails.send({
          from: "Filar <noreply@filar.app>", // Wymaga zweryfikowanej domeny w Resend
          to: email,
          subject: "Jesteś na liście oczekujących Filar.",
          html: confirmationEmailHtml(),
        });
      } catch (emailErr) {
        // Email failed, ale zapis się udał — logujemy i kontynuujemy
        console.error("Resend email error:", emailErr);
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json(
      { error: "Coś poszło nie tak po naszej stronie." },
      { status: 500 }
    );
  }
}

// ═══ EMAIL TEMPLATE ═══
function confirmationEmailHtml() {
  return `
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8"><title>Witamy w Filar</title></head>
<body style="margin:0; padding:0; background:#0a0a0b; color:#f5f3ee; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width:560px; margin:0 auto; padding:48px 32px;">
    <div style="font-size:32px; letter-spacing:-0.02em; color:#d4a373; margin-bottom:32px; font-weight:400;">
      Filar
    </div>

    <h1 style="font-size:28px; line-height:1.2; margin:0 0 24px 0; font-weight:400;">
      Jesteś na liście. Dziękujemy.
    </h1>

    <p style="font-size:16px; line-height:1.6; color:#c9c5b9; margin:0 0 16px 0;">
      Cieszymy się, że jesteś z nami od początku. Damy Ci znać, gdy beta będzie gotowa do testów &mdash; przed innymi.
    </p>

    <p style="font-size:16px; line-height:1.6; color:#c9c5b9; margin:0 0 32px 0;">
      Pierwsze 100 osób z listy dostaje <strong style="color:#d4a373;">30% zniżki na pierwsze 6 miesięcy</strong> dowolnego płatnego planu. Twoja zniżka jest zarezerwowana.
    </p>

    <div style="border-top:1px solid #2a2a30; padding-top:24px; margin-top:32px;">
      <p style="font-size:13px; color:#6b6760; margin:0; line-height:1.6;">
        Jeśli nie zapisywałeś/aś się &mdash; zignoruj tę wiadomość, nie zrobimy z nią nic więcej.
      </p>
      <p style="font-size:12px; color:#6b6760; margin:16px 0 0 0; font-family:monospace;">
        Filar &middot; warstwa analityczna nad KSeF &middot; 2026
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
