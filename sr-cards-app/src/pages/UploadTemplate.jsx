import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, ShoppingCart, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function UploadTemplate() {
  const navigate = useNavigate();
  const { addCard, setCartIds, selectedTemplate } = useApp();
  const [title, setTitle] = useState('');
  const [frontImage, setFrontImage] = useState('');
  const [backImage, setBackImage] = useState('');

  const handleFile = (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setter(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddToCart = () => {
    if (!frontImage) {
      alert('Please upload your template image first.');
      return;
    }
    const created = addCard({
      id: `tpl-upload-${Date.now()}`,
      fullName: title.trim() || 'Custom Uploaded Template',
      classOrDesig: 'Custom Template',
      idNumber: `UPL-${String(Date.now()).slice(-4)}`,
      photo: frontImage,
      backImage: backImage || '',
      template: selectedTemplate
        ? { ...selectedTemplate, cardImage: frontImage, name: title.trim() || 'Custom Uploaded Template' }
        : { id: 'custom-upload', name: title.trim() || 'Custom Uploaded Template', cardImage: frontImage },
      cartOnly: true,
    });
    setCartIds((prev) => (prev.includes(created.id) ? prev : [created.id, ...prev]));
    navigate('/cart');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Upload Your Template</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#172B20]">Template / Card Name (Optional)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. School ID Card Design"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
          />
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#172B20]">Front Side Template *</span>
            {frontImage && (
              <button type="button" onClick={() => setFrontImage('')} className="text-[11px] font-bold text-red-500">
                Remove
              </button>
            )}
          </div>
          {frontImage ? (
            <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center p-2">
              <img src={frontImage} alt="Front Template" className="max-h-48 object-contain rounded-lg" />
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] p-6 cursor-pointer hover:bg-[#DCFCE7] transition-colors">
              <Upload className="h-6 w-6 text-[#15803D]" />
              <span className="text-xs font-bold text-[#15803D]">Upload Front Template Image</span>
              <span className="text-[10px] text-[#64748B]">PNG, JPG or JPEG</span>
              <input type="file" accept="image/*" onChange={(e) => handleFile(e, setFrontImage)} className="hidden" />
            </label>
          )}
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#172B20]">Back Side Template (Optional)</span>
            {backImage && (
              <button type="button" onClick={() => setBackImage('')} className="text-[11px] font-bold text-red-500">
                Remove
              </button>
            )}
          </div>
          {backImage ? (
            <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center p-2">
              <img src={backImage} alt="Back Template" className="max-h-48 object-contain rounded-lg" />
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-5 cursor-pointer hover:bg-[#F1F5F9] transition-colors">
              <ImageIcon className="h-5 w-5 text-[#64748B]" />
              <span className="text-xs font-bold text-[#475569]">Upload Back Template Image</span>
              <input type="file" accept="image/*" onChange={(e) => handleFile(e, setBackImage)} className="hidden" />
            </label>
          )}
        </div>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
