// Served by Next.js because Firebase Hosting ignores dot-folders in apps/web/public.
const BODY = [
  "Contact: mailto:raj@innuir.com",
  "Expires: 2027-12-15T00:00:00.000Z",
  "Preferred-Languages: en, ja",
  "Canonical: https://www.rajagobalan.com/.well-known/security.txt",
  "Policy: https://www.rajagobalan.com/en/terms",
  "",
].join("\n");

export const dynamic = "force-static";

export function GET() {
  return new Response(BODY, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
