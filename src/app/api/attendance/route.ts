import { NextResponse } from "next/server";

type Attendance = {
  id: number;
  employeeId: number;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "Present" | "Late" | "Absent";
};

const store = globalThis as typeof globalThis & {
  attendanceStore?: Attendance[];
};

if (!store.attendanceStore) {
  store.attendanceStore = [
    {
      id: 1,
      employeeId: 1,
      employeeName: "Aarav Sharma",
      date: "2026-12-11",
      checkIn: "09:05",
      checkOut: "18:00",
      status: "Present",
    },
    {
      id: 2,
      employeeId: 2,
      employeeName: "Priya Verma",
      date: "2026-12-11",
      checkIn: "09:15",
      checkOut: "18:10",
      status: "Present",
    },
    {
      id: 3,
      employeeId: 3,
      employeeName: "Rahul Mehta",
      date: "2026-12-11",
      checkIn: "09:45",
      checkOut: "18:00",
      status: "Late",
    },
    {
      id: 4,
      employeeId: 4,
      employeeName: "Sneha Patel",
      date: "2026-12-11",
      checkIn: "",
      checkOut: "",
      status: "Absent",
    },
  ];
}

// GET: Fetch attendance records
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const employeeId = searchParams.get("employeeId");

  let records = store.attendanceStore!;

  if (date) {
    records = records.filter((record) => record.date === date);
  }

  if (employeeId) {
    records = records.filter(
      (record) => record.employeeId === Number(employeeId)
    );
  }

  return NextResponse.json({
    success: true,
    total: records.length,
    attendance: records,
  });
}

// POST: Mark employee attendance
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      employeeId,
      employeeName,
      date,
      checkIn,
      checkOut,
    } = body;

    if (
      !Number.isInteger(Number(employeeId)) ||
      Number(employeeId) <= 0 ||
      typeof employeeName !== "string" ||
      !employeeName.trim() ||
      typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      typeof checkIn !== "string" ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(checkIn)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid employee, date and check-in time are required.",
        },
        { status: 400 }
      );
    }

    if (
      checkOut &&
      (typeof checkOut !== "string" ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(checkOut) ||
        checkOut < checkIn)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Check-out time must be valid and after check-in.",
        },
        { status: 400 }
      );
    }

    const alreadyMarked = store.attendanceStore!.some(
      (record) =>
        record.employeeId === Number(employeeId) && record.date === date
    );

    if (alreadyMarked) {
      return NextResponse.json(
        {
          success: false,
          message: "Attendance has already been marked for this employee and date.",
        },
        { status: 409 }
      );
    }

    const newRecord: Attendance = {
      id:
        Math.max(0, ...store.attendanceStore!.map((record) => record.id)) + 1,
      employeeId: Number(employeeId),
      employeeName: employeeName.trim(),
      date,
      checkIn,
      checkOut: checkOut || "",
      status: checkIn > "09:30" ? "Late" : "Present",
    };

    store.attendanceStore!.push(newRecord);

    return NextResponse.json(
      {
        success: true,
        message: "Attendance marked successfully.",
        record: newRecord,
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
