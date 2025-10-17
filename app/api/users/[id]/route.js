import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET - Ambil user berdasarkan ID
export async function GET(req, { params }) {
  try {
    const { id } = params;

    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// PUT - Update user
export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const { name, email } = await req.json();

    // Validasi input
    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    // Cek apakah user exist
    const existingUser = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Cek apakah email sudah digunakan user lain
    const emailExists = await prisma.user.findFirst({
      where: {
        email,
        NOT: {
          id: parseInt(id),
        },
      },
    });

    if (emailExists) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    // Update user
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name,
        email,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// DELETE - Hapus user
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

    // Cek apakah user exist
    const existingUser = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Hapus user
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
