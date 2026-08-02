export async function GET() {
  return Response.json({ status: "ok", service: "sc-unlimited-command", timestamp: new Date().toISOString() });
}
