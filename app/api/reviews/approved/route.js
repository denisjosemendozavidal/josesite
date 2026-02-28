import { getApprovedReviews } from "../../../../lib/api-helpers";

export async function GET() {
  const reviews = await getApprovedReviews();
  return Response.json(reviews);
}
