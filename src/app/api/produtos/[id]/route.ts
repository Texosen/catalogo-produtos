import dbConnect from "@/lib/mongoose";
import Produto from "@/models/Produto";
import { NextResponse } from "next/server";
import type { NextRequest } from 'next/server';

export async function DELETE(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    await dbConnect();
    await Produto.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
}