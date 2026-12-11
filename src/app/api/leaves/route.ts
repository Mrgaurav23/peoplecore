import { NextResponse } from "next/server";

type LeaveStatus = "Pending" | "Approved" | "Rejected";
type LeaveType = "Casual" | "Sick" | "Annual";

type Leave = {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
};

const globalForLeaves = globalThis as typeof globalThis & {
  leavesStore?: Leave[];
};

const leavesStore: Leave[] =
  globalForLeaves.leavesStore ??
  [
    {
      id: "LEV001",
      employeeId: "EMP001",
      employeeName: "Aarav Sharma",
      leaveType: "Casual",
      startDate: "2026-12-15",
      endDate: "2026-12-16",
      reason: "Personal work",
      status: "Pending",
      appliedOn: "2026-12-10",
    },
    {
      id: "LEV002",
      employeeId: "EMP002",
      employeeName: "Priya Verma",
      leaveType: "Sick",
      startDate: "2026-12-08",
      endDate: "2026-12-09",
      reason: "Health issue",
      status: "Approved",
      appliedOn: "2026-12-07",
    },
    {
      id: "LEV003",
      employeeId: "EMP003",
      employeeName: "Rahul Mehta",
      leaveType: "Annual",
      startDate: "2026-12-20",
      endDate: "2026-12-22",
      reason: "Family trip",
      status: "Pending",
      appliedOn: "2026-12-09",
    },
  ];

globalForLeaves.leavesStore = leavesStore;

// GET: Fetch all leave requests
export async function GET() {
  return NextResponse.json({
    success: true,
    count: leavesStore.length,
    leaves: leavesStore,
  });
}

// POST: Create a new leave request
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      employeeId,
      employeeName,
      leaveType,
      startDate,
      endDate,
      reason,
    } = body;

    if (
      !employeeId ||
      !employeeName ||
      !leaveType ||
      !startDate ||
      !endDate ||
      !reason
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const validLeaveTypes = ["Casual", "Sick", "Annual"];

    if (!validLeaveTypes.includes(leaveType)) {
      return NextResponse.json(
        { success: false, message: "Invalid leave type." },
        { status: 400 }
      );
    }

    const validDate = (date: string) =>
      /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) &&
      new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;

    if (!validDate(startDate) || !validDate(endDate)) {
      return NextResponse.json(
        { success: false, message: "Please provide valid dates." },
        { status: 400 }
      );
    }

    if (endDate < startDate) {
      return NextResponse.json(
        { success: false, message: "End date cannot be before start date." },
        { status: 400 }
      );
    }

    const overlappingLeave = leavesStore.find(
      (leave) =>
        leave.employeeId === employeeId &&
        leave.status !== "Rejected" &&
        startDate <= leave.endDate &&
        endDate >= leave.startDate
    );

    if (overlappingLeave) {
      return NextResponse.json(
        {
          success: false,
          message: "This employee already has an overlapping leave request.",
        },
        { status: 409 }
      );
    }

    const newLeave: Leave = {
      id: `LEV${String(leavesStore.length + 1).padStart(3, "0")}`,
      employeeId,
      employeeName,
      leaveType: leaveType as LeaveType,
      startDate,
      endDate,
      reason: String(reason).trim(),
      status: "Pending",
      appliedOn: new Date().toISOString().slice(0, 10),
    };

    leavesStore.push(newLeave);

    return NextResponse.json(
      {
        success: true,
        message: "Leave request submitted successfully.",
        leave: newLeave,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request data." },
      { status: 400 }
    );
  }
}
