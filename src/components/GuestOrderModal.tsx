import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Screen } from '../types';
import OrderWizard from './OrderWizard';

interface GuestOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (screen: Screen) => void;
  onRequestLogin?: (email?: string, orderId?: string) => void;
}

export default function GuestOrderModal({
  isOpen,
  onClose,
  onNavigate,
}: GuestOrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-zinc-200 max-h-[92vh] overflow-y-auto p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <OrderWizard onNavigate={onNavigate} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
