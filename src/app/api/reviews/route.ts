import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { deleteReview, getReviews, saveReview } from "@/backend/services/store";
import { ReviewItem } from "@/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  const reviews = await getReviews(!authed);
  return NextResponse.json({ reviews });
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const reviewText = String(body.reviewText || "").trim();
    if (!customerName || !reviewText) {
      return NextResponse.json(
        { error: "Customer name and review text are required." },
        { status: 400 }
      );
    }

    const review: ReviewItem = {
      id: body.id ? String(body.id) : `rev-${Date.now()}`,
      projectId: String(body.projectId || ""),
      projectName: String(body.projectName || "General Project"),
      customerName,
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
      reviewText,
      reviewDate: body.reviewDate || new Date().toISOString(),
      status: body.status || "pending",
    };

    const saved = await saveReview(review);
    return NextResponse.json({ review: saved });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Review id required" }, { status: 400 });
  }
  await deleteReview(id);
  return NextResponse.json({ ok: true });
}
