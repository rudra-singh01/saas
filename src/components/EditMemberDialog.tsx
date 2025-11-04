"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Upload, User } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import axios from "axios";

interface MembershipPlan {
  _id: string;
  type: string;
  price: number;
  duration: number;
  description: string;
  benefits: string[];
}

interface Member {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
  membershipId: string;
  membershipAmount: number;
  isPaid: boolean;
  paymentMethod: string;
  paymentStatus: string;
  paymentDate: string;
  createdAt: string;
  updatedAt: string;
}

interface EditMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member;
  onSuccess: () => void;
}

export default function EditMemberDialog({ isOpen, onClose, member, onSuccess }: EditMemberDialogProps) {
  const [formData, setFormData] = useState({
    name: member.name || "",
    email: member.email || "",
    phone: member.phone || "",
    membershipId: member.membershipId || "",
    membershipAmount: member.membershipAmount?.toString() || "",
    image: member.image || "",
  });
  const [membershipPlans, setMembershipPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>(member.image || "");
  const { addToast } = useToast();

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name || "",
        email: member.email || "",
        phone: member.phone || "",
        membershipId: member.membershipId || "",
        membershipAmount: member.membershipAmount?.toString() || "",
        image: member.image || "",
      });
      setImagePreview(member.image || "");
    }
  }, [member]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        setFormData(prev => ({
          ...prev,
          image: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMembershipChange = (membershipId: string) => {
    const selectedPlan = membershipPlans.find(plan => plan._id === membershipId);
    setFormData(prev => ({
      ...prev,
      membershipId,
      membershipAmount: selectedPlan?.price.toString() || ""
    }));
  };

  const fetchMembershipPlans = async () => {
    try {
      const response = await axios.get("/api/membership/get-all-plans");
      const data = response.data;
      if (data.success) {
        setMembershipPlans(data.plans);
      }
    } catch (error) {
      console.error("Error fetching membership plans:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.membershipId || !formData.membershipAmount) {
      addToast({
        type: "error",
        title: "Validation Error",
        description: "Please fill in all required fields",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.put("/api/member/update", {
        id: member._id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        membershipId: formData.membershipId,
        membershipAmount: parseFloat(formData.membershipAmount),
        image: formData.image,
      });

      const data = response.data;

      if (data.success) {
        addToast({
          type: "success",
          title: "Success",
          description: "Member updated successfully!",
        });
        onSuccess();
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to update member: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error updating member:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error updating member",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMembershipPlans();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Edit Member</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Profile Image
            </label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 text-gray-500" />
                )}
              </div>
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload-edit"
                />
                <label
                  htmlFor="image-upload-edit"
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 text-sm"
                >
                  <Upload className="w-4 h-4" />
                  Upload Image
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <Input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Membership Plan *
            </label>
            <select
              value={formData.membershipId}
              onChange={(e) => handleMembershipChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a plan</option>
              {membershipPlans.map((plan) => (
                <option key={plan._id} value={plan._id}>
                  {plan.type.charAt(0).toUpperCase() + plan.type.slice(1)} - ${plan.price} ({plan.duration} months)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Membership Amount ({'\u20B9'}) *
            </label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={formData.membershipAmount}
              onChange={(e) => handleInputChange("membershipAmount", e.target.value)}
              placeholder="Enter membership amount"
              required
            />
          </div>

          <DialogFooter className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? "Updating..." : "Update Member"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
