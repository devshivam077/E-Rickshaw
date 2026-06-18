import { NextRequest } from "next/server";
import { connectDB } from "@/lib/connectDB";
import User from "@/models/User";

// ----------------------- GET -----------------------
export async function GET() {
  try {
    await connectDB();
    const users = await User.find();
    return Response.json({ success: true, users });
  } catch (err: any) {
    console.error("GET Error:", err);
    return Response.json(
      { success: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}

// ----------------------- POST -----------------------
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const data = await req.json();

    if (!data?.name || !data?.email) {
      return Response.json(
        { success: false, error: "Name and email required" },
        { status: 400 }
      );
    }

    const user = await User.create(data);
    return Response.json({ success: true, data: user }, { status: 201 });
  } catch (err: any) {
    console.error("POST Error:", err);
    return Response.json(
      { success: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}

// ----------------------- PUT -----------------------
export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const { id, name, email } = await req.json();

    if (!id) {
      return Response.json(
        { success: false, error: "ID required" },
        { status: 400 }
      );
    }

    const updated = await User.findByIdAndUpdate(
      id,
      { name, email },
      { new: true }
    );

    if (!updated) {
      return Response.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: updated });
  } catch (err: any) {
    console.error("PUT Error:", err);
    return Response.json(
      { success: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}

// ----------------------- DELETE -----------------------
export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { id } = await req.json();

    if (!id) {
      return Response.json(
        { success: false, error: "ID required" },
        { status: 400 }
      );
    }

    const deleted = await User.findByIdAndDelete(id);

    if (!deleted) {
      return Response.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, message: "User deleted" });
  } catch (err: any) {
    console.error("DELETE Error:", err);
    return Response.json(
      { success: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}
