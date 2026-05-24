import { db, users } from "@/db";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await currentUser();

  const email = user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress || "";
  const name = user?.fullName || [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.username || email.split('@')[0] || "New User";

  if (!email) {
    return NextResponse.json({ error: "User email not found" }, { status: 400 });
  }

  try {
    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (userResult.length == 0) {
      const newUser = await db
        .insert(users)
        .values({
          email,
          name,
          credits: 1000,
        })
        .returning();

      return NextResponse.json({ user: newUser[0] });
    } else {
      return NextResponse.json({ user: userResult[0] });
    }
  } catch (e) {
    console.log("Error Creating User: ", e);

    return NextResponse.json(
      { error: "Failed to create new user" },
      { status: 500 }
    );
  }
}