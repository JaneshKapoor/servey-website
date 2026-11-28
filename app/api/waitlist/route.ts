import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * The waitlist is closed.
 *
 * Servey shipped on 29 October 2026. The sign-up UI came off the site with
 * the launch copy, but this endpoint stayed live and functional for another
 * month, which meant two things could still happen:
 *
 *   - a new row could be written to the `waitlist` collection for a product
 *     that no longer has a waiting list, and
 *   - the confirmation mail would go out saying "We're building it now, and
 *     you'll be among the first to know the moment it's ready to download",
 *     which stopped being true the day it shipped.
 *
 * Neither is reachable from the site any more, but an endpoint that writes to
 * the database and sends mail is reachable by anyone who knows the path. So
 * it is retired here rather than left to be found.
 *
 * 410, not 404: the route existed and is deliberately gone. A crawler that
 * remembers it should drop it, and anyone reading a log can tell this was a
 * decision rather than a mistake.
 *
 * The 23 existing rows are untouched. app/privacy/page.tsx still describes
 * them and the rights that attach to them - see the note at the top of that
 * page about the waitlist section applying to anyone who signed up before
 * launch.
 */
const GONE = {
  ok: false,
  error: "The Servey waitlist is closed - the app is out.",
  mac: "https://servey.in/download/Servey.dmg",
  site: "https://servey.in",
} as const;

export async function POST() {
  return NextResponse.json(GONE, { status: 410 });
}

export async function GET() {
  return NextResponse.json(GONE, { status: 410 });
}
