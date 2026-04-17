"use client";

import { X } from "lucide-react";

interface WelcomeModalProps {
  onClose: () => void;
}

export function WelcomeModal({ onClose }: WelcomeModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="text-4xl mb-4">👋</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Selamat Datang!</h2>
        <p className="text-gray-600 mb-4">Selamat datang di CV saya</p>
        <button
          onClick={onClose}
          className="bg-[#556378] text-white px-6 py-2 rounded-lg hover:bg-[#3730a3] transition-colors"
        >
          Lanjutkan
        </button>
      </div>
    </div>
  );
}
