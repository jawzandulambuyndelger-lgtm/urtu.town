import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Phone, ExternalLink } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedUnit?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  selectedUnit
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unit, setUnit] = useState(selectedUnit || '');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedUnit) {
      setUnit(selectedUnit);
    }
  }, [selectedUnit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-[#121620] border border-[#273042] rounded-2xl overflow-hidden shadow-2xl animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#202737] bg-[#151a26]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#c5a880]/20 flex items-center justify-center text-[#d4af37]">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base sm:text-lg font-heading">
                Зөвлөгөө авах & Холбоо барих
              </h3>
              <span className="text-xs text-[#8e98aa]">URTU TOWN Борлуулалтын алба</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#1e2535] hover:bg-[#2b354a] text-[#8e98aa] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white font-heading">
                Хүсэлтийг хүлээн авлаа!
              </h4>
              <p className="text-xs sm:text-sm text-[#9aa3b2] max-w-sm mx-auto leading-relaxed">
                Баярлалаа, {name}. Манай зөвлөх таны {phone} дугаарт холбогдож {unit ? `"${unit}" сууцны` : 'төслийн'} дэлгэрэнгүй мэдээллийг өгөх болно.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold text-xs"
              >
                Ойлголоо
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {unit && (
                <div className="p-3 rounded-xl bg-[#181e2b] border border-[#c5a880]/30 flex items-center justify-between text-xs">
                  <span className="text-[#8e98aa]">Сонгосон сууц:</span>
                  <span className="font-bold text-[#fcebc7]">{unit}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#cbd5e1] mb-1.5">
                  Таны нэр <span className="text-[#d4af37]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Бүтэн нэрээ оруулна уу"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0e1117] border border-[#273042] text-white placeholder-[#5d6778] focus:outline-none focus:border-[#c5a880] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#cbd5e1] mb-1.5">
                  Утасны дугаар <span className="text-[#d4af37]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Утасны дугаараа оруулна уу"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0e1117] border border-[#273042] text-white placeholder-[#5d6778] focus:outline-none focus:border-[#c5a880] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#cbd5e1] mb-1.5">
                  Тэмдэглэл / Асуулт
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Төлбөрийн нөхцөл, лизинг, давхар сонголтын талаар..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0e1117] border border-[#273042] text-white placeholder-[#5d6778] focus:outline-none focus:border-[#c5a880] text-sm resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Илгээж байна...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Хүсэлт илгээх</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct links */}
              <div className="pt-3 border-t border-[#1d2331] flex items-center justify-center gap-4 text-xs text-[#8a94a6]">
                <a
                  href={PROJECT_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span>·</span>
                <a
                  href={PROJECT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
