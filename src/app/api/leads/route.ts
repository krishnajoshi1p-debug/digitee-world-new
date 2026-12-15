import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

interface LeadRequestBody {
  name?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  serviceInterest?: string;
  websiteType?: string;
  budgetRange?: string;
  preferredContactMethod?: string;
  projectRequirements?: string;
  additionalInfo?: string;
  companyWebsite?: string; // honeypot
  sourcePage?: string;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || entry.resetAt < now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as LeadRequestBody;

    // Honeypot spam check: silently reject automated bots without storing
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json(
        { error: "Unable to process submission." },
        { status: 400 }
      );
    }

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const serviceInterest = body.serviceInterest?.trim() || "";
    const projectRequirements = body.projectRequirements?.trim() || "";

    if (!name || !email || !phone || !serviceInterest || !projectRequirements) {
      return NextResponse.json(
        {
          error:
            "Please complete all required fields: name, phone, email, service, and requirements.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const combinedRequirements = [
      body.websiteType ? `Website Type: ${body.websiteType.trim()}` : null,
      body.preferredContactMethod
        ? `Preferred Contact: ${body.preferredContactMethod.trim()}`
        : null,
      projectRequirements,
      body.additionalInfo ? `Additional Info: ${body.additionalInfo.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const record = {
      name,
      email,
      phone,
      business_name: body.businessName?.trim() || null,
      city: "Kota, Rajasthan",
      service_interest: serviceInterest,
      budget_range: body.budgetRange?.trim() || null,
      project_requirements: combinedRequirements,
      source_page: body.sourcePage?.trim() || "/",
      status: "new",
    };

    // Option 1: Supabase persistence
    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("leads")
        .insert([record])
        .select("id")
        .single();

      if (error) {
        console.error("Supabase lead insert error:", error.message);
        return NextResponse.json(
          { error: "Unable to save your enquiry right now. Please try again later." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          leadId: data?.id,
          message:
            "Thank you. Your enquiry has been saved and routed to the DIGITEE WORLD team.",
        },
        { status: 201 }
      );
    }

    // Option 2: Webhook forwarding
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!webhookRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver your enquiry to the configured endpoint." },
          { status: 502 }
        );
      }
      return NextResponse.json(
        {
          ok: true,
          message: "Thank you. Your enquiry has been sent to DIGITEE WORLD.",
        },
        { status: 201 }
      );
    }

    // Honest unconfigured response (never return fake 201 success)
    return NextResponse.json(
      {
        configured: false,
        error:
          "The enquiry submission backend is not configured yet. Please configure Supabase or LEAD_WEBHOOK_URL in .env.local before accepting live submissions.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
