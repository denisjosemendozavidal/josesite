import { saveReview } from "../../../../lib/api-helpers";

export async function POST(request) {
  try {
    const body = await request.json();
    await saveReview(body);
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
