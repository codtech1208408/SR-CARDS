import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Pencil, Check, Folder, CreditCard, ChevronRight, X, FolderPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const navigate = useNavigate();
  const { selectedTemplate, generatedCards, addCard, cartIds, setCartIds, folders, createFolder, renameFolder, addCardToFolder, removeCardFromFolder, removeFolder } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [selectedOrderIds, setSelectedOrderIds] = useState(() => cartIds);
  const [showSummary, setShowSummary] = useState(false);
  const [activeTab, setActiveTab] = useState('cards');
  const [selectedFolderIds, setSelectedFolderIds] = useState([]);
  const [openFolderId, setOpenFolderId] = useState(null);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [moveMode, setMoveMode] = useState('existing');
  const [moveTargetFolderId, setMoveTargetFolderId] = useState('');
  const [moveNewFolderName, setMoveNewFolderName] = useState('');
  const [folderToast, setFolderToast] = useState('');

  const selectedCards = generatedCards.filter((c) => cartIds.includes(c.id));
  const orderCards = selectedCards.filter((c) => selectedOrderIds.includes(c.id));
  const allSelected = selectedCards.length > 0 && selectedCards.every((c) => selectedOrderIds.includes(c.id));

  const toggleAll = () => {
    setSelectedOrderIds(allSelected ? [] : selectedCards.map((c) => c.id));
  };

  const toggleOne = (id) => {
    setSelectedOrderIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const folderOrderCards = folders.filter((f) => selectedFolderIds.includes(f.id)).flatMap((f) => f.cards || []);
  const qty = activeTab === 'folders' ? folderOrderCards.length : orderCards.length;
  const pricePerCard = selectedTemplate?.price || 30;
  const subtotal = qty * pricePerCard;
  const shipping = 50;
  const total = subtotal + shipping;

  if (showSummary) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
        <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
          <button type="button" onClick={() => setShowSummary(false)} className="p-1 text-[#172B20]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-[#172B20]">Order Summary</h1>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm space-y-2.5 text-xs">
            <h2 className="text-sm font-bold text-[#172B20] pb-2 border-b border-[#F1F5F9]">Order Summary</h2>
            <div className="flex justify-between text-[#475569]">
              <span>Total Cards</span>
              <span className="font-semibold text-[#172B20]">{qty}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Price per Card</span>
              <span className="font-semibold text-[#172B20]">₹{pricePerCard}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#172B20]">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Shipping</span>
              <span className="font-semibold text-[#172B20]">₹{shipping}</span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-[#E2E8F0] text-sm font-extrabold text-[#172B20]">
              <span>Total Amount</span>
              <span>₹{total}</span>
            </div>
          </div>
        </main>

        <div className="p-4 bg-white border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowSummary(false)}
            className="rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => navigate(`/payment?amount=${total}&count=${qty}`)}
            className="rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
          >
            Proceed to Pay →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Your Cart</h1>
        <button
          type="button"
          onClick={() => setShowCreateFolder(true)}
          className="ml-auto rounded-lg border border-[#15803D] bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-bold text-[#15803D] hover:bg-[#DCFCE7]"
        >
          + Create Folder
        </button>
      </header>

      <div className="px-4 pt-3 pb-2 bg-white border-b border-[#E2E8F0] shrink-0">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F1F5F9] p-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab('cards');
              setOpenFolderId(null);
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
              activeTab === 'cards' ? 'bg-white text-[#172B20] shadow-sm' : 'text-[#64748B]'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('folders')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
              activeTab === 'folders' ? 'bg-[#15803D] text-white shadow-sm' : 'text-[#64748B]'
            }`}
          >
            <Folder className="h-4 w-4" />
            Folders
          </button>
        </div>
      </div>

      {activeTab === 'cards' && selectedCards.length > 0 && (
        <div className="flex items-center justify-between px-4 pt-3 pb-1 shrink-0">
          <span className="text-xs font-bold text-[#172B20]">Total Cards : {selectedCards.length}</span>
          <button type="button" onClick={toggleAll} className="flex items-center gap-1.5 text-xs font-semibold text-[#172B20]">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border ${
                allSelected ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#94A3B8] bg-white'
              }`}
            >
              {allSelected && <Check className="h-3 w-3" strokeWidth={3} />}
            </span>
            Select All
          </button>
        </div>
      )}

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {activeTab === 'folders' ? (
          openFolderId ? (
            (() => {
              const opened = folders.find((f) => f.id === openFolderId);
              if (!opened) return null;
              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <button type="button" onClick={() => setOpenFolderId(null)} className="flex items-center gap-1 text-xs font-bold text-[#15803D]">
                      <ArrowLeft className="h-3.5 w-3.5" /> Back to Folders
                    </button>
                    <span className="text-xs font-bold text-[#172B20]">{opened.name} ({opened.cards?.length || 0})</span>
                  </div>
                  {(opened.cards || []).length === 0 ? (
                    <div className="rounded-2xl bg-white p-8 text-center border border-[#E2E8F0]">
                      <p className="text-xs text-[#64748B]">No cards in this folder yet.</p>
                    </div>
                  ) : (
                    (opened.cards || []).map((c) => (
                      <div key={c.id} className="rounded-2xl bg-white p-3.5 shadow-sm border border-[#E2E8F0] flex items-center gap-3">
                        <div className="h-11 w-11 rounded-lg bg-[#E2E8F0] overflow-hidden shrink-0 flex items-center justify-center">
                          {c.photo ? <img src={c.photo} alt={c.fullName} className="h-full w-full object-cover" /> : <span className="text-[9px] text-[#64748B]">Photo</span>}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#172B20] truncate">{c.fullName || 'Unnamed'}</p>
                          <p className="text-[11px] text-[#64748B] truncate">{c.classOrDesig || ''} {c.idNumber ? `| ${c.idNumber}` : ''}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ ...c, _folderId: opened.id })}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg shrink-0"
                          title="Delete Card"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              );
            })()
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#172B20]">
                <span className="flex items-center gap-1.5">
                  <Folder className="h-4 w-4 text-[#15803D]" />
                  My Folders ({folders.length})
                </span>
              </div>
              {folders.length === 0 ? (
                <div className="rounded-2xl bg-white p-8 text-center border border-[#E2E8F0]">
                  <p className="text-xs text-[#64748B]">No folders yet. Tap "+ Create Folder" above or select cards and tap "Add to Folder".</p>
                </div>
              ) : (
                folders.map((fld) => {
                  const checked = selectedFolderIds.includes(fld.id);
                  return (
                    <div
                      key={fld.id}
                      className={`rounded-2xl border p-3 flex items-center gap-3 transition-all ${
                        checked ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedFolderIds((prev) =>
                            prev.includes(fld.id) ? prev.filter((x) => x !== fld.id) : [...prev, fld.id]
                          )
                        }
                        className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                          checked ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#CBD5E1] bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </button>
                      <Folder className="h-7 w-7 text-[#F59E0B] fill-[#FBBF24] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#172B20] truncate">{fld.name}</p>
                        <p className="text-[11px] text-[#64748B]">{fld.cards?.length || 0} Cards</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setRenameTarget(fld);
                          setRenameValue(fld.name);
                        }}
                        className="p-1.5 text-[#15803D] hover:bg-white rounded-lg"
                        title="Rename Folder"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget({ id: fld.id, fullName: fld.name, _isFolder: true })}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                        title="Delete Folder"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenFolderId(fld.id)}
                        className="p-1 text-[#64748B] hover:text-[#172B20]"
                        title="Open Folder"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )
        ) : selectedCards.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-xs text-[#64748B]">
            No cards selected in cart.
          </div>
        ) : (
          selectedCards.map((card) => {
            const checked = selectedOrderIds.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => navigate(`/preview-card?id=${card.id}&view=1`)}
                className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm cursor-pointer active:scale-[0.99] transition-transform"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOne(card.id);
                  }}
                  className={`flex h-5 w-5 items-center justify-center rounded border shrink-0 ${
                    checked ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#94A3B8] bg-white'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </button>
                <div className="h-12 w-12 rounded-xl bg-[#F0FDF4] flex items-center justify-center overflow-hidden shrink-0">
                  {card.photo ? (
                    <img src={card.photo} alt={card.fullName} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-sm font-extrabold text-[#15803D]">{card.fullName?.[0] || 'S'}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-[#172B20] truncate">{card.fullName}</h3>
                  <p className="text-[11px] text-[#64748B] truncate">
                    {card.classOrDesig} | {card.idNumber}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/enter-details?id=${card.id}&fromCart=1`);
                    }}
                    className="p-1.5 text-[#15803D] hover:bg-[#F0FDF4] rounded-lg"
                    title="Edit card"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(card);
                    }}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                    title="Remove card"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-2.5 shrink-0">
        {folderToast && (
          <div className="rounded-xl bg-[#ECFDF5] border border-[#86EFAC] px-3 py-2 text-xs font-bold text-[#15803D] text-center">
            {folderToast}
          </div>
        )}
        {activeTab === 'cards' && selectedCards.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (orderCards.length === 0) {
                alert('Please select at least one card to add to folder.');
                return;
              }
              setMoveMode(folders.length > 0 ? 'existing' : 'new');
              setMoveTargetFolderId(folders[0]?.id || '');
              setShowMoveModal(true);
            }}
            className="w-full flex items-center justify-between rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-2.5 text-sm font-bold text-[#172B20] hover:bg-[#DCFCE7] transition-colors"
          >
            <span className="flex items-center gap-2">
              <FolderPlus className="h-4 w-4 text-[#15803D]" />
              Add to Folder ({orderCards.length})
            </span>
            <ChevronRight className="h-4 w-4 text-[#64748B]" />
          </button>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => {
              if (activeTab === 'folders') {
                if (folderOrderCards.length === 0) {
                  alert('Please select a folder that has at least one card.');
                  return;
                }
                const addedIds = [];
                folderOrderCards.forEach((c) => {
                  const created = addCard({ ...c, id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, cartOnly: true });
                  addedIds.push(created.id);
                });
                setCartIds((prev) => [...new Set([...prev, ...addedIds])]);
                setShowSummary(true);
                return;
              }
              if (orderCards.length === 0) {
                alert('Please select at least one card to place order.');
                return;
              }
              setShowSummary(true);
            }}
            className="rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
          >
            Place Order →
          </button>
        </div>
      </div>

      {showCreateFolder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172B20]">Create New Folder</h3>
              <button type="button" onClick={() => setShowCreateFolder(false)} className="text-[#64748B]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="e.g. Class 10 - Section A"
              className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!newFolderName.trim()) return;
                createFolder(newFolderName);
                setNewFolderName('');
                setShowCreateFolder(false);
                setActiveTab('folders');
              }}
              className="w-full rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white"
            >
              Create Folder
            </button>
          </div>
        </div>
      )}

      {renameTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172B20]">Rename Folder</h3>
              <button type="button" onClick={() => setRenameTarget(null)} className="text-[#64748B]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!renameValue.trim()) return;
                renameFolder(renameTarget.id, renameValue);
                setRenameTarget(null);
              }}
              className="w-full rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white"
            >
              Save Name
            </button>
          </div>
        </div>
      )}

      {showMoveModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-3">
          <div className="w-full max-w-[330px] rounded-2xl bg-white p-4 space-y-3.5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Folder className="h-5 w-5 text-[#15803D]" />
                <h3 className="text-base font-bold text-[#172B20]">Add to Folder</h3>
              </div>
              <button type="button" onClick={() => setShowMoveModal(false)} className="p-1 text-[#64748B]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMoveMode('existing')}
                className={`flex items-start gap-2 rounded-xl border p-2.5 text-left ${moveMode === 'existing' ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0]'}`}
              >
                <span className="text-xs font-bold text-[#172B20]">Existing Folder</span>
              </button>
              <button
                type="button"
                onClick={() => setMoveMode('new')}
                className={`flex items-start gap-2 rounded-xl border p-2.5 text-left ${moveMode === 'new' ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0]'}`}
              >
                <span className="text-xs font-bold text-[#172B20]">Create New</span>
              </button>
            </div>
            {moveMode === 'existing' ? (
              <div className="max-h-[180px] overflow-y-auto space-y-2">
                {folders.length === 0 ? (
                  <p className="text-xs text-[#64748B] text-center py-3">No folders yet. Switch to Create New.</p>
                ) : (
                  folders.map((fld) => (
                    <button
                      key={fld.id}
                      type="button"
                      onClick={() => setMoveTargetFolderId(fld.id)}
                      className={`w-full flex items-center gap-2.5 rounded-xl border p-2.5 text-left ${
                        moveTargetFolderId === fld.id ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0]'
                      }`}
                    >
                      <Folder className="h-5 w-5 text-[#F59E0B] fill-[#FBBF24] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#172B20] truncate">{fld.name}</p>
                        <p className="text-[10px] text-[#64748B]">{fld.cards?.length || 0} Cards</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            ) : (
              <input
                type="text"
                value={moveNewFolderName}
                onChange={(e) => setMoveNewFolderName(e.target.value)}
                placeholder="e.g. Class 10 - Section A"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
              />
            )}
            <button
              type="button"
              onClick={() => {
                let targetId = moveTargetFolderId;
                let targetName = '';
                if (moveMode === 'new') {
                  const created = createFolder(moveNewFolderName);
                  if (!created) return;
                  targetId = created.id;
                  targetName = created.name;
                  setMoveNewFolderName('');
                } else {
                  const target = folders.find((f) => f.id === targetId);
                  if (!target) return;
                  targetName = target.name;
                }
                orderCards.forEach((c) => addCardToFolder(targetId, c));
                setShowMoveModal(false);
                setFolderToast(`Added ${orderCards.length} card(s) to "${targetName}"`);
                setTimeout(() => setFolderToast(''), 2500);
              }}
              className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md"
            >
              Add to Folder
            </button>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <div className="space-y-1 text-center">
              <h3 className="text-sm font-bold text-[#172B20]">Are you sure you want to delete it?</h3>
              <p className="text-xs text-[#64748B] truncate">{deleteTarget.fullName}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (deleteTarget._isFolder) {
                    removeFolder(deleteTarget.id);
                    setSelectedFolderIds((prev) => prev.filter((x) => x !== deleteTarget.id));
                  } else if (deleteTarget._folderId) {
                    removeCardFromFolder(deleteTarget._folderId, deleteTarget.id);
                  } else {
                    setCartIds((prev) => prev.filter((id) => id !== deleteTarget.id));
                    setSelectedOrderIds((prev) => prev.filter((id) => id !== deleteTarget.id));
                  }
                  setDeleteTarget(null);
                }}
                className="rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
