import { NextResponse } from "next/server";

type Department = {
  id: number;
  name: string;
  description: string;
  manager: string;
  createdAt: string;
};

const store = globalThis as typeof globalThis & {
  departmentsStore?: Department[];
};

if (!store.departmentsStore) {
  store.departmentsStore = [
    {
      id: 1,
      name: "Engineering",
      description: "Software development and technical operations",
      manager: "Aarav Sharma",
      createdAt: "2026-01-01",
    },
    {
      id: 2,
      name: "Human Resources",
      description: "Employee management and recruitment",
      manager: "Priya Verma",
      createdAt: "2026-01-01",
    },
    {
      id: 3,
      name: "Marketing",
      description: "Marketing campaigns and brand management",
      manager: "Sneha Patel",
      createdAt: "2026-01-01",
    },
    {
      id: 4,
      name: "Finance",
      description: "Financial planning and accounting",
      manager: "Aditya Singh",
      createdAt: "2026-01-01",
    },
  ];
}

// GET: Fetch all departments
export async function GET() {
  return NextResponse.json({
    success: true,
    total: store.departmentsStore!.length,
    departments: store.departmentsStore,
  });
}

// POST: Create a department
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, description, manager } = body;

    if (typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Department name is required.",
        },
        { status: 400 }
      );
    }

    const normalizedName = name.trim();

    const exists = store.departmentsStore!.some(
      (department) =>
        department.name.toLowerCase() === normalizedName.toLowerCase()
    );

    if (exists) {
      return NextResponse.json(
        {
          success: false,
          message: "This department already exists.",
        },
        { status: 409 }
      );
    }

    const newDepartment: Department = {
      id:
        Math.max(0, ...store.departmentsStore!.map((item) => item.id)) + 1,
      name: normalizedName,
      description:
        typeof description === "string" ? description.trim() : "",
      manager: typeof manager === "string" ? manager.trim() : "",
      createdAt: new Date().toISOString().split("T")[0],
    };

    store.departmentsStore!.push(newDepartment);

    return NextResponse.json(
      {
        success: true,
        message: "Department created successfully.",
        department: newDepartment,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request data.",
      },
      { status: 400 }
    );
  }
}
