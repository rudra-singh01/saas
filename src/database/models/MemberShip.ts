import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    gymId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Gym",
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["basic", "premium", "deluxe"], // clearly identifies the plan
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number, // in months
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    benefits: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const MembershipModel =
  mongoose.models.Membership || mongoose.model("Membership", membershipSchema);

export default MembershipModel;
