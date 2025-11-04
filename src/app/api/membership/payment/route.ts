import dbConnect from "@/database/DbConnect/db.config";
import memberModel from "@/database/models/Member";
import memberShipModel from "@/database/models/MemberShip";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { memberId, paymentMethod, paymentStatus, isPaid } = await request.json() as {
      memberId: string;
      paymentMethod: string;
      paymentStatus: string;
      isPaid: boolean;
    };

    const member = await memberModel.findById(memberId);
    if (!member) {
      return NextResponse.json(
        { success: false, message: "Member not found" },
        { status: 404 }
      );
    }

    const membership = await memberShipModel.findById(member.membershipId);
    if (!membership) {
      return NextResponse.json(
        { success: false, message: "Membership plan not found or invalid" },
        { status: 400 }
      );
    }

    // ✅ Helper function to remove time (keep only date)
    const truncateDate = (date: Date): Date => {
      const localDate = new Date(date);
      return new Date(Date.UTC(localDate.getFullYear(), localDate.getMonth(), localDate.getDate()));
    };

    // ✅ Create payment and next payment dates
    const paymentDate: Date = truncateDate(new Date());
    const nextPaymentDue: Date = truncateDate(new Date());
    nextPaymentDue.setMonth(nextPaymentDue.getMonth() + membership.duration);

    // ✅ Update member details
    member.paymentMethod = paymentMethod;
    member.paymentStatus = paymentStatus;
    member.paymentDate = paymentDate;
    member.nextPaymentDue = nextPaymentDue;
    member.isPaid = isPaid;

    await member.save();

    return NextResponse.json(
      { success: true, message: "Payment processed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing payment:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
