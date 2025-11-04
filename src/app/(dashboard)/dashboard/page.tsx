import React from "react";
import { TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome back, Alex.{" Here's"} your {"gym's"} performance overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Active Members</h3>
          <p className="text-3xl font-bold text-gray-900">250</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-600 mb-2">New Sign-Ups (30d)</h3>
          <p className="text-3xl font-bold text-gray-900">25</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Revenue (30d)</h3>
          <p className="text-3xl font-bold text-gray-900">$15,000</p>
        </div>
      </div>

      {/* Monthly Overview */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Monthly Overview</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Membership Growth Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Membership Growth</h3>
                <p className="text-sm text-gray-500">Last 30 Days</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+15%</span>
              </div>
            </div>
            
            {/* Simple Chart Placeholder */}
            <div className="h-48 flex items-end justify-between space-x-2">
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 bg-blue-500 rounded-t" style={{height: '60%'}}></div>
                <span className="text-xs text-gray-500">Week 1</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 bg-blue-500 rounded-t" style={{height: '40%'}}></div>
                <span className="text-xs text-gray-500">Week 2</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 bg-blue-500 rounded-t" style={{height: '70%'}}></div>
                <span className="text-xs text-gray-500">Week 3</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 bg-blue-500 rounded-t" style={{height: '85%'}}></div>
                <span className="text-xs text-gray-500">Week 4</span>
              </div>
            </div>
          </div>

          {/* Revenue by Service */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Revenue by Service</h3>
                <p className="text-sm text-gray-500">Last 30 Days</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">+8%</span>
              </div>
            </div>
            
            {/* Empty chart area */}
            <div className="h-48 flex items-center justify-center text-gray-400">
              <p className="text-sm">Chart will be displayed here</p>
            </div>
            
            {/* Service labels */}
            <div className="flex justify-between text-sm text-gray-500 mt-4">
              <span>Gym</span>
              <span>Classes</span>
              <span>Training</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


