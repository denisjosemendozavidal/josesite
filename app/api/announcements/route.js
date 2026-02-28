import { getAnnouncements } from "../../../lib/api-helpers";

export async function GET() {
  const announcements = await getAnnouncements();
  return Response.json(announcements);
}
