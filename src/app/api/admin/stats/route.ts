import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

async function verifyAdmin(clerkId: string) {
  const user = await prisma.user.findUnique({ where: { clerkId } });
  return user?.role === "ADMIN" ? user : null;
}

export async function GET() {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = await verifyAdmin(clerkId);
    if (!admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [
      totalUsers,
      totalCompanies,
      companyCounts,
      recentUsers,
      recentCompanies,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.company.count(),
      prisma.company.groupBy({
        by: ["status"],
        _count: true,
      }),
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          createdAt: true,
          _count: { select: { companies: true } },
        },
      }),
      prisma.company.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: {
          user: { select: { firstName: true, lastName: true } },
        },
      }),
    ]);

    const statusMap: Record<string, number> = {};
    for (const c of companyCounts) {
      statusMap[c.status] = c._count;
    }

    return NextResponse.json({
      stats: {
        totalUsers,
        totalCompanies,
        pendingCompanies: statusMap["PENDING"] || 0,
        approvedCompanies: statusMap["APPROVED"] || 0,
        rejectedCompanies: statusMap["REJECTED"] || 0,
      },
      recentUsers,
      recentCompanies,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
