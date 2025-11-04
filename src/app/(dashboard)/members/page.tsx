"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Plus, Edit, Trash2, Mail, Phone, CreditCard, Calendar, User } from "lucide-react";
import AddMemberDialog from "@/components/AddMemberDialog";
import EditMemberDialog from "@/components/EditMemberDialog";
import { useToast } from "@/components/ui/toast";
import axios from "axios";
import Loader from "@/components/ui/loader";
import { Input } from "@/components/ui/Input";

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
  nextPaymentDue: string;
  createdAt: string;
  updatedAt: string;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [query, setQuery] = useState("");
  const { addToast } = useToast();

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/member/get-all-members");
      const data = response.data;

      if (data.success) {
        setMembers(data.members);
      } else {
        console.error("Failed to fetch members:", data.message);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    if (!confirm("Are you sure you want to delete this member?")) {
      return;
    }

    try {
      const response = await axios.delete(`/api/member/delete?id=${memberId}`);

      const data = response.data;

      if (data.success) {
        setMembers(members.filter(member => member._id !== memberId));
        addToast({
          type: "success",
          title: "Success",
          description: "Member deleted successfully!",
        });
      } else {
        addToast({
          type: "error",
          title: "Error",
          description: `Failed to delete member: ${data.message}`,
        });
      }
    } catch (error) {
      console.error("Error deleting member:", error);
      addToast({
        type: "error",
        title: "Error",
        description: "Error deleting member",
      });
    }
  };

  const handleEditMember = (member: Member) => {
    setSelectedMember(member);
    setIsEditDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPlanColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "basic":
        return "bg-blue-100 text-blue-800";
      case "premium":
        return "bg-purple-100 text-purple-800";
      case "deluxe":
        return "bg-gold-100 text-gold-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      // Trim the query to detect empty or whitespace-only input.
      const cleanedQuery = query.trim();

      if (cleanedQuery.length > 0) {
        searchMembers(cleanedQuery);
      } else {
        // If the input is empty (or only spaces) restore the full members list
        // instead of showing "No members".
        fetchMembers();
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(delayDebounce);
  }, [query]);


  async function searchMembers(searchQuery: string) {
    setLoading(true);
    try {
      // Guard: avoid calling the API for empty or whitespace-only queries
      if (!searchQuery || searchQuery.trim().length === 0) {
        setLoading(false);
        return;
      }

      const res = await fetch(`/api/member/search?query=${encodeURIComponent(
        searchQuery
      )}`);
      const data = await res.json();
      if (data.success) {
        setMembers(data.members);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setLoading(false);
    }
  }


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen overflow-hidden">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-4 sm:py-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        {/* Left: Heading */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Members</h1>
          <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
            Manage your gym members
          </p>
        </div>

        {/* Right: Search + Add button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Input
            type="text"
            placeholder="Search members..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border border-gray-300 px-3 py-2 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium justify-center sm:justify-start"
          >
            <Plus className="w-4 h-4" />
            <span>Add Member</span>
          </Button>
        </div>
      </div>


      {members.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <User className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No members yet</h3>
          <p className="text-gray-600 mb-4">Add your first member to get started.</p>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Member
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {members.map((member) => (
            <div
              key={member._id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-4 sm:p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-500">Member</p>
                  </div>
                </div>
                <div className="flex gap-1 sm:gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditMember(member)}
                    className="p-1 sm:p-2 hover:bg-gray-100"
                  >
                    <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteMember(member._id)}
                    className="p-1 sm:p-2 hover:bg-red-50"
                  >
                    <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{member.email}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{member.phone}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-600" />
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getPlanColor(
                        "basic"
                      )}`}
                    >
                      Plan
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {'\u20B9'}{member.membershipAmount}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Payment Status:</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      member.paymentStatus
                    )}`}
                  >
                    {member.paymentStatus.charAt(0).toUpperCase() + member.paymentStatus.slice(1)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    Joined: {new Date(member.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {member.nextPaymentDue && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      nextPaymentDue: {new Date(member.nextPaymentDue).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <AddMemberDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSuccess={() => {
          setIsAddDialogOpen(false);
          fetchMembers();
        }}
      />

      {selectedMember && (
        <EditMemberDialog
          isOpen={isEditDialogOpen}
          onClose={() => {
            setIsEditDialogOpen(false);
            setSelectedMember(null);
          }}
          member={selectedMember}
          onSuccess={() => {
            setIsEditDialogOpen(false);
            setSelectedMember(null);
            fetchMembers();
          }}
        />
      )}
    </div>
  );
}