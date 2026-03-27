import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

async function verifyAdmin(clerkId: string) {
  const user = await prisma.user.findUnique({ where: { clerkId } });
  return user?.role === "ADMIN" ? user : null;
}

// GET - List all companies for admin review
export async function GET(request: Request) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = await verifyAdmin(clerkId);
    if (!admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "PENDING";

    const companies = await prisma.company.findMany({
      where: { status: status as "PENDING" | "APPROVED" | "REJECTED" },
      include: {
        user: {
          select: { firstName: true, lastName: true, email: true },
        },
        gallery: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const counts = await prisma.company.groupBy({
      by: ["status"],
      _count: true,
    });

    return NextResponse.json({ companies, counts });
  } catch (error) {
    console.error("Admin companies error:", error);
    return NextResponse.json(
      { error: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}

// PATCH - Approve or reject a company
export async function PATCH(request: Request) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = await verifyAdmin(clerkId);
    if (!admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { companyId, action, rejectionReason } = await request.json();

    if (!companyId || !["APPROVED", "REJECTED"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (action === "REJECTED" && !rejectionReason) {
      return NextResponse.json(
        { error: "Rejection reason is required" },
        { status: 400 }
      );
    }

    const company = await prisma.company.update({
      where: { id: companyId },
      data: {
        status: action,
        rejectionReason: action === "REJECTED" ? rejectionReason : null,
      },
    });

    return NextResponse.json({
      message: `Company ${action.toLowerCase()} successfully`,
      company,
    });
  } catch (error) {
    console.error("Admin action error:", error);
    return NextResponse.json(
      { error: "Failed to update company" },
      { status: 500 }
    );
  }
}
