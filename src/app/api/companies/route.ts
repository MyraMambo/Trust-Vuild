import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { companySchema } from "@/lib/validations";

// GET - List approved companies (public) or user's companies (authenticated)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const region = searchParams.get("region") || "";
    const myCompanies = searchParams.get("my") === "true";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 12;

    if (myCompanies) {
      const { userId: clerkId } = await auth();
      if (!clerkId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      const user = await prisma.user.findUnique({ where: { clerkId } });
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      const companies = await prisma.company.findMany({
        where: { userId: user.id },
        include: { gallery: true },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({ companies });
    }

    // Public directory - only approved companies
    const where = {
      status: "APPROVED" as const,
      ...(search && {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { city: { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ],
      }),
      ...(region && { region: { contains: region, mode: "insensitive" as const } }),
    };

    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        include: { gallery: true },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.company.count({ where }),
    ]);

    return NextResponse.json({
      companies,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Companies fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}

// POST - Register a new company
export async function POST(request: Request) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { clerkId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const body = await request.json();
    const validated = companySchema.parse(body);

    const company = await prisma.company.create({
      data: {
        ...validated,
        website: validated.website || null,
        userId: user.id,
      },
    });

    return NextResponse.json(
      { message: "Company registered successfully. Pending admin review.", company },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error && typeof error === "object" && "name" in error && error.name === "ZodError") {
      const zodError = error as unknown as { errors: Array<{ message: string }> };
      return NextResponse.json(
        { error: zodError.errors[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return NextResponse.json(
        { error: "A company with this license or taxpayer number already exists" },
        { status: 409 }
      );
    }

    console.error("Company registration error:", error);
    return NextResponse.json(
      { error: "Failed to register company" },
      { status: 500 }
    );
  }
}
