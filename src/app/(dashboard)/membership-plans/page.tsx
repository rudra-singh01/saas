"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Plus, Edit, Trash2, Calendar, Star, IndianRupee } from "lucide-react";
import AddPlanDialog from "@/components/AddPlanDialog";
import EditPlanDialog from "@/components/EditPlanDialog";
import { useToast } from "@/components/ui/toast";
import axios from "axios";
import Loader from "@/components/ui/loader";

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

export default function MembershipPlansPage() {
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const { addToast } = useToast();

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/membership/get-all-plans");
      const data = response.data;

      if (data.success) {
        setPlans(data.plans);
      } else {
        console.error("Failed to fetch plans:", data.message);
      }
    } catch (error) {
      console.error("Error fetching plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    if (!confirm("Are you sure you want to delete this plan?")) {
      return;
    }

    try {
      const response = await axios.delete(`/api/membership/delete?id=${planId}`);

      const data = response.data;

      if (data.success) {
        setPlans(plans.filter(plan => plan._id !== planId));
        addToast({
          type: "success",
          title: "Success",
          description: "Plan deleted successfully!",
        });
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to delete plan: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error deleting plan:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error deleting plan",
      });
    }
  };

  const handleEditPlan = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setIsEditDialogOpen(true);
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "basic":
        return "from-blue-500 to-blue-600";
      case "premium":
        return "from-purple-500 to-purple-600";
      case "deluxe":
        return "from-amber-500 to-amber-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "basic":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "premium":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "deluxe":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  useEffect(() => {
    fetchPlans();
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Membership Plans</h1>
          <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">Manage your gym membership plans</p>
        </div>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white w-full sm:w-auto justify-center sm:justify-start shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Plan</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {plans.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4">
            <Star className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No plans yet</h3>
          <p className="text-gray-600 mb-4">Create your first membership plan to get started.</p>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Plan
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {plans.map((plan) => (
            <div
              key={plan._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300"
            >
              {/* Header Section with Gradient */}
              <div className={`bg-gradient-to-r ${getTypeColor(plan.type)} p-4 relative`}>
                <div className="flex justify-between items-start">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-gray-800 border border-white/50">
                    <span className={`${getTypeBadgeColor(plan.type)}`}>
                      {plan.type}
                    </span>
                  </span>

                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditPlan(plan)}
                      className="h-7 w-7 p-0 rounded-full bg-white/90 hover:bg-white shadow-sm"
                    >
                      <Edit className="w-3.5 h-3.5 text-gray-700" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeletePlan(plan._id)}
                      className="h-7 w-7 p-0 rounded-full bg-white/90 hover:bg-red-50 shadow-sm"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-600" />
                    </Button>
                  </div>
                </div>

                {/* Price Display */}
                <div className="mt-6 text-white">
                  <div className="flex items-baseline gap-1">
                    <IndianRupee className="w-6 h-6" />
                    <span className="text-4xl font-bold">{plan.price}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 text-white/90">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {plan.duration} {plan.duration === 1 ? "month" : "months"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5">
                {plan.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{plan.description}</p>
                )}

                {plan.benefits && plan.benefits.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">Benefits</h4>
                    <ul className="space-y-2">
                      {plan.benefits.slice(0, 3).map((benefit, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <div className="mt-0.5 p-1 bg-green-100 rounded-full">
                            <Star className="w-3 h-3 text-green-600 flex-shrink-0" />
                          </div>
                          <span className="flex-1">{benefit}</span>
                        </li>
                      ))}
                      {plan.benefits.length > 3 && (
                        <li className="text-xs text-gray-500 ml-7">
                          +{plan.benefits.length - 3} more benefits
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <AddPlanDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSuccess={() => {
          setIsAddDialogOpen(false);
          fetchPlans();
        }}
      />

      {selectedPlan && (
        <EditPlanDialog
          isOpen={isEditDialogOpen}
          onClose={() => {
            setIsEditDialogOpen(false);
            setSelectedPlan(null);
          }}
          plan={selectedPlan}
          onSuccess={() => {
            setIsEditDialogOpen(false);
            setSelectedPlan(null);
            fetchPlans();
          }}
        />
      )}
    </div>
  );
}