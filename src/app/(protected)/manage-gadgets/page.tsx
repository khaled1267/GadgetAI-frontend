'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Settings, Trash, Edit, Plus, Cpu, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useGadgets, useDeleteGadget } from '@/hooks/useGadgets';
import PageContainer from '@/components/common/PageContainer';

export default function ManageGadgets() {
  const { user } = useAuth();
  const { data, isLoading, error } = useGadgets({ seller: user?.id });
  const deleteMutation = useDeleteGadget();

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this gadget listing?')) {
      deleteMutation.mutate(id);
    }
  };

  const userGadgets = data?.data || [];

  const totalGadgets = userGadgets.length;
  
  const categoryCount: Record<string, number> = {};
  let totalPrice = 0;
  
  userGadgets.forEach((g: any) => {
    categoryCount[g.category] = (categoryCount[g.category] || 0) + 1;
    totalPrice += g.price;
  });
  
  const totalCategories = Object.keys(categoryCount).length;
  const avgPrice = totalGadgets > 0 ? totalPrice / totalGadgets : 0;
  
  const pieData = Object.entries(categoryCount).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#6366f1', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <PageContainer>
    <div className="space-y-8 py-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Manage Listings</h1>
          <p className="text-xs text-text-muted">Manage your listed smart gadgets and tracking logs.</p>
        </div>
        <Link
          href="/add-gadget"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-white hover:bg-accent-primary-hover shadow-sm transition-all"
        >
          <Plus className="h-4 w-4" /> Add New Listing
        </Link>
      </div>

      {/* Statistics Section */}
      {!isLoading && !error && userGadgets.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="lg:col-span-1 space-y-4 sm:space-y-6 flex flex-col justify-center">
            <div className="glass-effect rounded-2xl p-4 sm:p-6 flex flex-col justify-center shadow-sm h-full">
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Total Gadgets</p>
              <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-foreground">{totalGadgets}</p>
            </div>
            <div className="glass-effect rounded-2xl p-4 sm:p-6 flex flex-col justify-center shadow-sm h-full">
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Total Categories</p>
              <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-foreground">{totalCategories}</p>
            </div>
            <div className="glass-effect rounded-2xl p-4 sm:p-6 flex flex-col justify-center shadow-sm h-full">
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">Average Price</p>
              <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-foreground">${avgPrice.toFixed(2)}</p>
            </div>
          </div>
          <div className="lg:col-span-3 glass-effect rounded-2xl p-4 sm:p-6 min-h-[300px] flex flex-col shadow-sm">
            <h3 className="text-sm font-semibold mb-2 sm:mb-4 text-text-muted uppercase tracking-wider">Gadget Distribution by Category</h3>
            <div className="flex-1 w-full h-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid var(--card-border)', backgroundColor: 'var(--card-bg)', backdropFilter: 'blur(12px)' }} 
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="glass-effect rounded-2xl overflow-hidden min-h-[40vh]">
        {isLoading ? (
          <div className="flex items-center justify-center h-[40vh]">
            <Loader2 className="h-8 w-8 animate-spin text-accent-primary" />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-[40vh] text-red-500 text-sm font-medium">
            Failed to load your listings.
          </div>
        ) : userGadgets.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-card-border bg-card-bg/25 text-xs font-semibold text-text-muted uppercase">
                  <th className="p-4">Gadget Details</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border text-xs">
                {userGadgets.map((gadget) => (
                  <tr key={gadget._id} className="hover:bg-card-bg/10 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      {gadget.imageUrl ? (
                        <div className="h-8 w-8 rounded-lg overflow-hidden shrink-0">
                          <img src={gadget.imageUrl} alt={gadget.title} className="h-full w-full object-cover" />
                        </div>
                      ) : (
                        <div className="h-8 w-8 rounded-lg bg-accent-primary/10 flex items-center justify-center text-accent-primary shrink-0">
                          <Cpu className="h-4 w-4" />
                        </div>
                      )}
                      <Link href={`/gadgets/${gadget._id}`} className="font-semibold hover:text-accent-primary transition-colors line-clamp-1">
                        {gadget.title}
                      </Link>
                    </td>
                    <td className="p-4 text-text-muted">{gadget.category}</td>
                    <td className="p-4 font-medium">${gadget.price.toFixed(2)}</td>
                    <td className="p-4 text-text-muted">{gadget.stock} units</td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <button className="inline-flex items-center justify-center p-1.5 rounded border border-card-border hover:text-accent-primary transition-colors cursor-not-allowed opacity-50" title="Edit functionality coming soon">
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(gadget._id)}
                        disabled={deleteMutation.isPending}
                        className="inline-flex items-center justify-center p-1.5 rounded border border-card-border hover:text-red-500 transition-colors disabled:opacity-50"
                      >
                        {deleteMutation.isPending && deleteMutation.variables === gadget._id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-red-500" />
                        ) : (
                          <Trash className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center flex flex-col items-center justify-center h-[40vh] space-y-4">
            <Cpu className="h-12 w-12 text-text-muted opacity-30" />
            <p className="text-sm text-text-muted">You have no active smart gadget listings.</p>
            <Link
              href="/add-gadget"
              className="text-xs text-accent-primary font-medium hover:underline mt-2"
            >
              Create your first listing
            </Link>
          </div>
        )}
      </div>
    </div>
    </PageContainer>
  );
}
