import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: "", // optional profile image URL
    },

    // 🔗 Relation to Gym (Owner)
    gymId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GymOwner",
      required: true,
    },

    // 🔗 Relation to Membership
    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membership",
      required: true,
    },
    membershipAmount: {
      type: Number,
      required: true,
    },
    // 💰 Payment Info
    isPaid: {
      type: Boolean,
      default: false,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi", "bank_transfer"],
      default: "cash",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    nextPaymentDue: {
      type: Date,
      required: false,
    },
    paymentDate: {
      type: Date,
      required: false,
    },
    
  },
  { timestamps: true }
);

const memberModel =
  mongoose.models.Member || mongoose.model("Member", memberSchema);

export default memberModel;
