'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Cpu, Plus, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { useCreateGadget, useGenerateDescription } from '@/hooks/useGadgets';
import PageContainer from '@/components/common/PageContainer';

export default function AddGadget() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('1');
  const [category, setCategory] = useState('Smart Home');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [aiFeatures, setAiFeatures] = useState('');
  const [error, setError] = useState('');
  
  const createMutation = useCreateGadget();
  const generateDescMutation = useGenerateDescription();

  const handleGenerateDescription = async () => {
    if (!title) {
      setError('Please enter a Gadget Title first to generate a description.');
      return;
    }
    setError('');
    try {
      const generatedText = await generateDescMutation.mutateAsync({
        title,
        category,
        features: aiFeatures,
      });
      setDescription(generatedText);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate description. Please try again.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title || !brand || !price || !category || !description || !imageUrl) {
      setError('Please fill in all required fields, including Image URL.');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Please enter a valid price greater than 0.');
      return;
    }

    const stockNum = parseInt(stock, 10);
    if (isNaN(stockNum) || stockNum < 0) {
      setError('Please enter a valid stock quantity.');
      return;
    }

    try {
      await createMutation.mutateAsync({
        title,
        brand,
        price: priceNum,
        stock: stockNum,
        category,
        imageUrl,
        description,
        aiFeatures: aiFeatures.split(',').map(f => f.trim()).filter(f => f),
      });

      router.push('/manage-gadgets');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create gadget listing. Please try again.');
    }
  };

  return (
    <PageContainer>
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">List a Smart Gadget</h1>
        <p className="text-xs text-text-muted">Register a new smart device to the marketplace.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-effect rounded-2xl p-8 space-y-6">
        {error && (
          <div className="rounded-md bg-red-500/10 p-3 text-xs text-red-500 font-medium">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Gadget Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AuraSync Hue Lightbar"
              className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Brand *</label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. AuraSync"
              className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            >
              <option>Smart Home</option>
              <option>Wearables</option>
              <option>AI Assistants</option>
              <option>Security</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Price ($ USD) *</label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="99.99"
              className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Stock Quantity *</label>
            <input
              type="number"
              min="0"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="1"
              className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase">Image URL *</label>
            <input
              type="url"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-xs font-semibold text-text-muted uppercase">Description *</label>
            <button
              type="button"
              onClick={handleGenerateDescription}
              disabled={generateDescMutation.isPending}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-primary hover:text-accent-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {generateDescMutation.isPending ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3" /> Generate with AI
                </>
              )}
            </button>
          </div>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the product specifications, condition, and smart behaviors..."
            className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
          />
        </div>

        {/* AI Features */}
        <div>
          <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-accent-secondary" /> AI Features (comma separated)
          </label>
          <input
            type="text"
            value={aiFeatures}
            onChange={(e) => setAiFeatures(e.target.value)}
            placeholder="Adaptive scheduling, voice recognition, habit-matching"
            className="w-full px-4 py-2 text-sm rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-accent-primary transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-text-muted bg-accent-primary/5 p-4 rounded-xl border border-accent-primary/10">
          <AlertCircle className="h-4 w-4 text-accent-primary shrink-0" />
          <span>This listing will immediately become searchable by the AI Shopping Assistant.</span>
        </div>

        {/* Submit */}
        <div className="flex gap-4 justify-end pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            disabled={createMutation.isPending}
            className="px-6 py-2.5 text-sm font-semibold rounded-lg border border-card-border hover:bg-card-bg/50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold text-white bg-accent-primary rounded-lg hover:bg-accent-primary-hover shadow-md transition-colors disabled:opacity-50"
          >
            {createMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {createMutation.isPending ? 'Creating...' : 'Create Listing'}
          </button>
        </div>
      </form>
    </div>
    </PageContainer>
  );
}
