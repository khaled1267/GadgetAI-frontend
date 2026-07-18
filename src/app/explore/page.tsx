'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import PageContainer from '@/components/common/PageContainer';
import { Search, Filter, RefreshCw, Cpu, Star, Loader2, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { useGadgets } from '@/hooks/useGadgets';
import { useDebounce } from '@/hooks/useDebounce'; // I will create this hook

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [category, setCategory] = useState('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sort, setSort] = useState<'newest' | 'price_asc' | 'price_desc' | 'rating'>('newest');
  const [page, setPage] = useState<number>(1);
  const limit = 12;

  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, minRating, sort]);
  
  const { data, isLoading, error, refetch } = useGadgets({
    search: debouncedSearch,
    category: category,
    minRating: minRating > 0 ? minRating : undefined,
    sort: sort,
    page: page,
    limit: limit
  });

  // Handle resetting filters
  const handleReset = () => {
    setSearchTerm('');
    setCategory('All');
    setMinRating(0);
    setSort('newest');
    setPage(1);
  };

  return (
    <PageContainer>
    <div className="space-y-8 py-4">
      {/* Header and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Explore Gadgets</h1>
          <p className="text-xs text-text-muted">Find next-generation devices listed by verified sellers.</p>
        </div>
        
        {/* Search Bar & Sort */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search smart gadgets, brands, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-full glass-effect bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>
          <div className="relative w-full sm:w-auto shrink-0">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="w-full sm:w-auto pl-9 pr-8 py-2 text-sm rounded-full glass-effect bg-background/50 focus:outline-none focus:border-accent-primary transition-colors appearance-none cursor-pointer text-text-muted"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="space-y-6">
          <div className="glass-effect rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-card-border pb-4">
              <h2 className="text-sm font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4 text-accent-primary" /> Filters
              </h2>
              <button onClick={handleReset} className="text-xs text-text-muted hover:text-accent-primary flex items-center gap-1">
                <RefreshCw className="h-3 w-3" /> Reset
              </button>
            </div>

            {/* Categories filter */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">Category</h3>
              <div className="space-y-1">
                {['All', 'Smart Home', 'Wearables', 'AI Assistants', 'Security'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left text-xs px-3 py-2 rounded-md transition-colors ${
                      category === cat
                        ? 'bg-accent-primary/15 text-accent-primary font-medium'
                        : 'text-text-muted hover:bg-card-border/50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>


            {/* Rating filter */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">Minimum Rating</h3>
              <div className="space-y-1">
                {[4, 3, 2, 0].map((ratingVal) => (
                  <button
                    key={ratingVal}
                    onClick={() => setMinRating(ratingVal)}
                    className={`w-full text-left text-xs px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
                      minRating === ratingVal
                        ? 'bg-accent-primary/15 text-accent-primary font-medium'
                        : 'text-text-muted hover:bg-card-border/50'
                    }`}
                  >
                    {ratingVal === 0 ? (
                      'All Ratings'
                    ) : (
                      <>
                        <div className="flex text-yellow-500">
                          {[...Array(ratingVal)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <span>& Up</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <main className="lg:col-span-3 space-y-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="glass-effect rounded-2xl h-80 animate-pulse bg-card-bg/50"></div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12 glass-effect rounded-2xl">
              <p className="text-red-500 font-medium">Failed to load gadgets.</p>
              <button onClick={() => refetch()} className="mt-4 text-xs bg-accent-primary text-white px-4 py-2 rounded-lg">Retry</button>
            </div>
          ) : data?.data.length === 0 ? (
            <div className="text-center py-12 glass-effect rounded-2xl flex flex-col items-center">
              <Search className="h-12 w-12 text-text-muted mb-4 opacity-50" />
              <h3 className="text-lg font-semibold text-foreground">No gadgets found</h3>
              <p className="text-sm text-text-muted mt-2">Try adjusting your filters or search terms.</p>
              <button onClick={handleReset} className="mt-6 text-sm text-accent-primary hover:underline">Clear all filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data?.data.map((gadget) => (
                  <Link
                    href={`/gadgets/${gadget._id}`}
                    key={gadget._id}
                    className="glass-effect rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col group block"
                  >
                    <div className="aspect-video bg-card-border overflow-hidden relative">
                      {gadget.imageUrl ? (
                        <img src={gadget.imageUrl} alt={gadget.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-card-bg to-card-border flex items-center justify-center">
                          <Cpu className="h-10 w-10 text-accent-primary/30 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      )}
                      <span className="absolute top-3 left-3 text-[10px] font-semibold bg-accent-primary/10 text-accent-primary px-2 py-0.5 rounded-full backdrop-blur-md">
                        {gadget.category}
                      </span>
                    </div>
  
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">{gadget.brand}</span>
                          <div className="flex items-center gap-1 text-[10px] text-yellow-500 font-semibold">
                            <Star className="h-3 w-3 fill-current" />
                            {gadget.rating > 0 ? gadget.rating.toFixed(1) : 'New'}
                          </div>
                        </div>
                        <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-accent-primary transition-colors">
                          {gadget.title}
                        </h3>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {gadget.aiFeatures?.slice(0, 2).map((feat) => (
                            <span
                              key={feat}
                              className="text-[9px] bg-accent-secondary/10 text-accent-secondary px-1.5 py-0.5 rounded-md font-medium"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
  
                      <div className="flex items-center justify-between border-t border-card-border pt-4">
                        <span className="font-bold text-sm text-foreground">${gadget.price.toFixed(2)}</span>
                        <span className="text-xs bg-accent-primary text-white font-semibold px-3 py-1.5 rounded-md group-hover:bg-accent-primary-hover transition-colors">
                          View Details
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              {data?.data && data.data.length > 0 && (
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 glass-effect p-4 rounded-2xl">
                  <div className="text-xs text-text-muted">
                    Showing <span className="font-semibold text-foreground">{Math.min((page - 1) * limit + 1, data.total)}</span> to <span className="font-semibold text-foreground">{Math.min(page * limit, data.total)}</span> of <span className="font-semibold text-foreground">{data.total}</span> gadgets
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-1.5 rounded-lg border border-card-border hover:bg-card-border/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="flex gap-1">
                      {[...Array(data.totalPages || 1)].map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setPage(i + 1)}
                          className={`w-7 h-7 rounded-lg text-xs font-medium flex items-center justify-center transition-colors ${
                            page === i + 1
                              ? 'bg-accent-primary text-white'
                              : 'hover:bg-card-border/50 text-text-muted'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setPage(p => Math.min(data.totalPages || 1, p + 1))}
                      disabled={page === (data.totalPages || 1)}
                      className="p-1.5 rounded-lg border border-card-border hover:bg-card-border/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
    </PageContainer>
  );
} 