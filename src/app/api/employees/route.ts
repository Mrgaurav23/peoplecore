import { NextResponse } from "next/server";

export type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  status: "Active" | "On Leave" | "Inactive";
};

const store = globalThis as typeof globalThis & {
  employeesStore?: Employee[];
};

if (!store.employeesStore) {
  store.employeesStore = [
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav@peoplecore.com",
      phone: "9876543210",
      department: "Engineering",
      designation: "Software Engineer",
      joiningDate: "2026-01-10",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@peoplecore.com",
      phone: "9876543211",
      department: "Human Resources",
      designation: "HR Executive",
      joiningDate: "2026-02-15",
      status: "Active",
    },
    {
      id: 3,
      name: "Rahul Mehta",
      email: "rahul@peoplecore.com",
      phone: "9876543212",
      department: "Engineering",
      designation: "Frontend Developer",
      joiningDate: "2026-03-01",
      status: "On Leave",
    },
    {
      id: 4,
      name: "Sneha Patel",
      email: "sneha@peoplecore.com",
      phone: "9876543213",
      department: "Marketing",
      designation: "Marketing Manager",
      joiningDate: "2026-04-05",
      status: "Active",
    },
  ];
}

// GET: Fetch all employees
export async function GET() {
  return NextResponse.json({
    success: true,
    total: store.employeesStore!.length,
    employees: store.employeesStore,
  });
}

// POST: Add a new employee
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      department,
      designation,
      joiningDate,
    } = body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !department?.trim() ||
      !designation?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email, department and designation are required.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailExists = store.employeesStore!.some(
      (employee) => employee.email.toLowerCase() === normalizedEmail
    );

    if (emailExists) {
      return NextResponse.json(
        {
          success: false,
          message: "An employee with this email already exists.",
        },
        { status: 409 }
      );
    }

    const newEmployee: Employee = {
      id:
        Math.max(0, ...store.employeesStore!.map((employee) => employee.id)) +
        1,
      name: name.trim(),
      email: normalizedEmail,
      phone: typeof phone === "string" ? phone.trim() : "",
      department: department.trim(),
      designation: designation.trim(),
      joiningDate:
        typeof joiningDate === "string" && joiningDate
          ? joiningDate
          : new Date().toISOString().split("T")[0],
      status: "Active",
    };

    store.employeesStore!.push(newEmployee);

    return NextResponse.json(
      {
        success: true,
        message: "Employee added successfully.",
        employee: newEmployee,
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
