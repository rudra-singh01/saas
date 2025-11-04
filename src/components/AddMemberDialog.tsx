"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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

interface AddMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddMemberDialog({
  isOpen,
  onClose,
  onSuccess,
}: AddMemberDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipId: "",
    membershipAmount: "",
    image: "",
  });
  const [membershipPlans, setMembershipPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const { addToast } = useToast();

  // 🔹 Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // 🔹 Handle image upload + preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        setFormData((prev) => ({
          ...prev,
          image: result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // 🔹 Handle membership plan change
  const handleMembershipChange = (membershipId: string) => {
    const selectedPlan = membershipPlans.find(
      (plan) => plan._id === membershipId
    );
    setFormData((prev) => ({
      ...prev,
      membershipId,
      membershipAmount: selectedPlan?.price.toString() || "",
    }));
  };

  // 🔹 Fetch all membership plans
  const fetchMembershipPlans = async () => {
    try {
      const response = await axios.get("/api/membership/get-all-plans");
      const data = response.data;
      if (data.success) setMembershipPlans(data.plans);
    } catch (error) {
      console.error("Error fetching membership plans:", error);
    }
  };

  // 🔹 Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.membershipId ||
      !formData.membershipAmount ||
      !formData.image
    ) {
      addToast({
        type: "error",
        title: "Validation Error",
        description: "Please fill in all fields",
      });
      return;
    }

    setLoading(true);

    try {
      // Step 1: Create member
      const response = await axios.post("/api/member/create", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        membershipId: formData.membershipId,
        membershipAmount: parseFloat(formData.membershipAmount),
        image: formData.image,
      });

      const data = response.data;

      if (data.success) {
        // ✅ Step 2: Trigger SMS
        await axios.post("/api/send-sms", {
          phone: formData.phone.startsWith("+91")
            ? formData.phone
            : `+91${formData.phone}`,
          message: `Hi ${formData.name}, welcome to our gym! 💪 Your membership has been successfully created.`,
        });

        addToast({
          type: "success",
          title: "Success",
          description: "Member created and SMS sent successfully!",
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          membershipId: "",
          membershipAmount: "",
          image: "",
        });
        setImagePreview("");
        onSuccess();
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to create member: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error creating member:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Something went wrong while creating member.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchMembershipPlans();
  }, [isOpen]);

  // 🔹 Render component
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Add New Member
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Profile Image */}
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
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                >
                  <Upload className="w-4 h-4" />
                  Upload Image
                </label>
              </div>
            </div>
          </div>

          {/* Name */}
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

          {/* Email */}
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

          {/* Phone */}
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

          {/* Membership Plan */}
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
                  {plan.type.charAt(0).toUpperCase() + plan.type.slice(1)} - ₹
                  {plan.price} ({plan.duration} months)
                </option>
              ))}
            </select>
          </div>

          {/* Membership Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Membership Amount (₹) *
            </label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={formData.membershipAmount}
              onChange={(e) =>
                handleInputChange("membershipAmount", e.target.value)
              }
              placeholder="Enter membership amount"
              required
            />
          </div>

          {/* Buttons */}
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
              {loading ? "Creating..." : "Create Member"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
