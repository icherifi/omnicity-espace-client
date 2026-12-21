import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";

import { createClient } from "@/utils/supabase/server";

/** Only same-site relative paths: blocks open redirects such as ?next=//evil.com. */
function safeNext(next: string | null): string {
  if (next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\")) {
    return next;
  }
  return "/";
}

/**
 * Target of the links in the emails (confirm signup, reset password, change email, invite).
 * Two link formats reach it:
 *  - our templates (supabase/templates): ?token_hash=...&type=signup|recovery|email_change|invite&next=/path
 *  - Supabase's default templates: Supabase verifies the link, then redirects here with ?code=...
 */
async function handleEmailLink(params: URLSearchParams): Promise<string> {
  const token_hash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const code = params.get("code");
  const next = safeNext(params.get("next"));

  if (token_hash && type) {
    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return next;
    console.error("Email link verification failed:", error.message);
  } else if (code) {
    // Supabase only adds ?code= once it has accepted the link. Exchanging it also needs a cookie
    // left in the browser that made the request, so it fails when the email is opened elsewhere.
    try {
      const { error } = await createClient().auth.exchangeCodeForSession(code);
      if (error) throw error;
      return next;
    } catch (error) {
      console.error("Email code exchange failed:", error instanceof Error ? error.message : error);
    }
    // The address is confirmed at this point: signing in is all that is left. A password reset,
    // on the other hand, cannot go on without the session.
    return next === "/reset-password" ? "/auth/error?type=recovery" : "/login?message=email-confirmed";
  }

  return `/auth/error?type=${encodeURIComponent(type ?? "")}`;
}

export async function GET(request: NextRequest) {
  const path = await handleEmailLink(request.nextUrl.searchParams);
  // A relative Location: request.url carries the address the server listens on (0.0.0.0 in
  // development), which the browser cannot follow.
  return new NextResponse(null, { status: 307, headers: { Location: path } });
}
