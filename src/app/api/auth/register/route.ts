import { NextRequest, NextResponse } from "next/server";
import { saveUser, getUserByEmail } from "@/lib/storage";
import type { UserProfile } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.name || !body.email || !body.industry) {
      return NextResponse.json({ error: "缺少必填字段（name, email, industry）" }, { status: 400 });
    }

    const existing = await getUserByEmail(body.email);
    if (existing) {
      return NextResponse.json({ error: "该邮箱已注册" }, { status: 409 });
    }

    const user: UserProfile = {
      id: crypto.randomUUID().slice(0, 8),
      name: body.name,
      company: body.company || "",
      email: body.email,
      industry: body.industry,
      interests: body.interests || [],
      createdAt: new Date().toISOString(),
    };

    await saveUser(user);
    return NextResponse.json({ user }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "请求格式错误" }, { status: 400 });
  }
}
