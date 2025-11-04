"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { X, Plus } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import axios from "axios";

interface MembershipPlan {
  _id: string;
  type: string;
  price: number;
  duration: number;
  description: string;
  benefits: string[];
  createdAt: string;
  updatedAt: string;
}

interface EditPlanDialogProps {
  isOpen: boolean;
  onClose: () => void;
  plan: MembershipPlan;
  onSuccess: () => void;
}

export default function EditPlanDialog({ isOpen, onClose, plan, onSuccess }: EditPlanDialogProps) {
  const [formData, setFormData] = useState({
    type: plan.type,
    price: plan.price.toString(),
    duration: plan.duration.toString(),
    description: plan.description || "",
    benefits: plan.benefits.length > 0 ? plan.benefits : [""],
  });
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (plan) {
      setFormData({
        type: plan.type,
        price: plan.price.toString(),
        duration: plan.duration.toString(),
        description: plan.description || "",
        benefits: plan.benefits.length > 0 ? plan.benefits : [""],
      });
    }
  }, [plan]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBenefitChange = (index: number, value: string) => {
    const newBenefits = [...formData.benefits];
    newBenefits[index] = value;
    setFormData(prev => ({
      ...prev,
      benefits: newBenefits
    }));
  };

  const addBenefit = () => {
    setFormData(prev => ({
      ...prev,
      benefits: [...prev.benefits, ""]
    }));
  };

  const removeBenefit = (index: number) => {
    if (formData.benefits.length > 1) {
      const newBenefits = formData.benefits.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        benefits: newBenefits
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.price || !formData.duration) {
      addToast({
        type: "error",
        title: "Validation Error",
        description: "Please fill in all required fields",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.put("/api/membership/update", {
        id: plan._id,
        type: formData.type,
        price: parseFloat(formData.price),
        duration: parseInt(formData.duration),
        description: formData.description,
        benefits: formData.benefits.filter(benefit => benefit.trim() !== ""),
      });

      const data = response.data;

      if (data.success) {
        addToast({
          type: "success",
          title: "Success",
          description: "Plan updated successfully!",
        });
        onSuccess();
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to update plan: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error updating plan:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error updating plan",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Edit Plan</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Plan Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange("type", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="basic">Basic</option>
              <option value="premium">Premium</option>
              <option value="deluxe">Deluxe</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price ($) *
            </label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) => handleInputChange("price", e.target.value)}
              placeholder="Enter price"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (months) *
            </label>
            <Input
              type="number"
              min="1"
              value={formData.duration}
              onChange={(e) => handleInputChange("duration", e.target.value)}
              placeholder="Enter duration in months"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Enter plan description"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Benefits
            </label>
            {formData.benefits.map((benefit, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  value={benefit}
                  onChange={(e) => handleBenefitChange(index, e.target.value)}
                  placeholder="Enter benefit"
                  className="flex-1"
                />
                {formData.benefits.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeBenefit(index)}
                    className="p-2 text-red-600 hover:bg-red-50"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={addBenefit}
              className="flex items-center gap-1 text-blue-600 hover:bg-blue-50"
            >
              <Plus className="w-4 h-4" />
              Add Benefit
            </Button>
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
              {loading ? "Updating..." : "Update Plan"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
