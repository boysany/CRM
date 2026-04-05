import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  title: string;
  isDarkMode: boolean;
}

export default function CreateModal({ isOpen, onClose, onSubmit, title, isDarkMode }: CreateModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    status: 'Active',
    value: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      user: 'Felix Adam',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
    });
    setFormData({ title: '', subtitle: '', status: 'Active', value: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className={cn(
              "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-8 rounded-3xl shadow-2xl z-[101] border",
              isDarkMode ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-100 text-gray-900"
            )}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Create New {title}</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Title / Name</label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={cn(
                    "w-full px-4 py-2 rounded-xl border outline-none focus:ring-2 transition-all",
                    isDarkMode ? "bg-gray-700 border-gray-600 focus:ring-white/20" : "bg-gray-50 border-gray-200 focus:ring-black/5"
                  )}
                  placeholder={`Enter ${title} name`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Subtitle / Description</label>
                <input
                  required
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className={cn(
                    "w-full px-4 py-2 rounded-xl border outline-none focus:ring-2 transition-all",
                    isDarkMode ? "bg-gray-700 border-gray-600 focus:ring-white/20" : "bg-gray-50 border-gray-200 focus:ring-black/5"
                  )}
                  placeholder="Enter description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className={cn(
                      "w-full px-4 py-2 rounded-xl border outline-none focus:ring-2 transition-all",
                      isDarkMode ? "bg-gray-700 border-gray-600 focus:ring-white/20" : "bg-gray-50 border-gray-200 focus:ring-black/5"
                    )}
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Negotiation">Negotiation</option>
                    <option value="Won">Won</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">Value (Optional)</label>
                  <input
                    type="text"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className={cn(
                      "w-full px-4 py-2 rounded-xl border outline-none focus:ring-2 transition-all",
                      isDarkMode ? "bg-gray-700 border-gray-600 focus:ring-white/20" : "bg-gray-50 border-gray-200 focus:ring-black/5"
                    )}
                    placeholder="e.g. $10,000"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-medium transition-colors",
                    isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"
                  )}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={cn(
                    "flex-1 py-3 rounded-xl font-medium transition-colors",
                    isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"
                  )}
                >
                  Create
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
