"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { IndianRupee } from "lucide-react";
import { useState } from "react";

interface Member {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
  gymId: string;
  membershipId: string;
  membershipAmount: number;
  isPaid: boolean;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
}

interface PaymentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (memberId: string, paymentMethod: string) => void;
  member: Member | null;
}

export default function PaymentStatusDialog({ isOpen, onClose, onSuccess, member }: PaymentDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState(member?.paymentMethod || "cash");

  if (!member) return null;

  const { _id: memberId, name: memberName, membershipAmount } = member;

  const handleSubmit = () => {
    onSuccess(memberId, paymentMethod);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">Process Payment for {memberName}</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200">
              <IndianRupee className="w-4 h-4 text-green-600" />
              <span className="text-lg font-semibold text-gray-900">₹{membershipAmount}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="cash">Cash</option>
              <option value="credit_card">Credit Card</option>
              <option value="upi">UPI</option>
            </select>
          </div>
        </div>
        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
          >
            Confirm Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}