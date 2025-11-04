"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IndianRupee, Star, CreditCard } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import Loader from "@/components/ui/loader";
import PaymentStatusDialog from "@/components/PaymentStatusDialog";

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

export default function FeeStatusPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const { addToast } = useToast();

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/member/all-not-paid-member");
      const data = response.data;

      if (data.success) {
        setMembers(data.members);
      } else {
        console.error("Failed to fetch members:", data.message);
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to fetch members: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error fetching members:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error fetching members",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMakePayment = async (memberId: string, paymentMethod: string) => {
    try {
      const response = await axios.post("/api/membership/payment", {
        memberId,
        paymentMethod,
        paymentStatus: "paid",
        isPaid: true,
      });
      const data = response.data;

      if (data.success) {
        addToast({
          type: "success",
          title: "Success",
          description: "Payment processed successfully!",
        });
        fetchMembers(); // Refresh the list to reflect updated payment status
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to process payment: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error processing payment:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error processing payment",
      });
    }
  };

  const handleOpenPaymentDialog = (member: Member) => {
    setSelectedMember(member);
    setIsPaymentDialogOpen(true);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen overflow-hidden">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-4 sm:py-2">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Unpaid Member Fees</h1>
          <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">Manage members with pending payments</p>
        </div>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4">
            <Star className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No unpaid members</h3>
          <p className="text-gray-600 mb-4">All members have cleared their payments.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {members.map((member) => (
            <div
              key={member._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300"
            >
              {/* Profile Section */}
              <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-6 pb-8">
                <div className="flex justify-center items-start mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      member.paymentStatus === 'pending' 
                        ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                        : 'bg-green-100 text-green-700 border border-green-200'
                    }`}
                  >
                    {member.paymentStatus.charAt(0).toUpperCase() + member.paymentStatus.slice(1)}
                  </span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg mb-3">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 text-center">{member.name}</h3>
                </div>
              </div>

              {/* Details Section */}
              <div className="p-5 space-y-3">
                {/* Amount */}
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-green-100 rounded-lg">
                      <IndianRupee className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Amount</span>
                  </div>
                  <span className="text-xl font-bold text-green-700">₹{member.membershipAmount}</span>
                </div>

                {/* Payment Status */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gray-100 rounded-lg">
                      <Star className="w-4 h-4 text-gray-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Status</span>
                  </div>
                  <span className={`text-sm font-semibold capitalize ${
                    member.isPaid ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {member.isPaid ? 'Paid' : 'Unpaid'}
                  </span>
                </div>

                {/* Make Payment Button */}
                <Button
                  onClick={() => handleOpenPaymentDialog(member)}
                  className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-semibold py-2.5 rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Make Payment
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedMember && (
        <PaymentStatusDialog
          isOpen={isPaymentDialogOpen}
          onClose={() => {
            setIsPaymentDialogOpen(false);
            setSelectedMember(null);
          }}
          onSuccess={handleMakePayment}
          member={selectedMember}
        />
      )}
    </div>
  );
}