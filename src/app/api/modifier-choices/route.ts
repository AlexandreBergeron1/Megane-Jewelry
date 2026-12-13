import { NextRequest, NextResponse } from "next/server";
import { wixServerClient } from "@/lib/wixServerClient";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name");
  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  const response = await wixServerClient.customizationsV3.queryCustomizations(
    { cursorPaging: { limit: 100 } },
    {}
  );

  const modifier = response.customizations?.find(
    (c) => c.name === name && c.customizationType === "MODIFIER"
  );

  const choices = (modifier?.choicesSettings?.choices ?? []).map((c) => ({
    _id: c._id,
    name: c.name,
  }));

  return NextResponse.json({ choices });
}