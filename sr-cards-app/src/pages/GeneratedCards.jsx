import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, ShoppingCart, Plus, Trash2, Pencil, Home, CreditCard, Folder, ChevronRight, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

export default function GeneratedCards() {
  const navigate = useNavigate();
  const { generatedCards, addCard, removeCard, cartIds, setCartIds, templates, setSelectedTemplate, folders, createFolder, renameFolder, updateCardInFolder, removeCardFromFolder, removeFolder } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [activeTab, setActiveTab] = useState('cards');
  const [selectedFolderIds, setSelectedFolderIds] = useState([]);
  const [openFolderId, setOpenFolderId] = useState(null);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [previewFolderCard, setPreviewFolderCard] = useState(null);
  const [previewSide, setPreviewSide] = useState('front');
  const [editFolderCard, setEditFolderCard] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [confirmFolderSave, setConfirmFolderSave] = useState(false);
  const myCards = generatedCards.filter((c) => !c.cartOnly);

  const allSelected = myCards.length > 0 && myCards.every((c) => cartIds.includes(c.id));

  const toggleAll = () => {
    setCartIds(allSelected ? [] : myCards.map((c) => c.id));
  };

  const toggleOne = (id) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Generated Cards</h1>
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="ml-auto p-1.5 rounded-lg text-[#15803D] hover:bg-[#F0FDF4]"
          title="Go to Home"
        >
          <Home className="h-5 w-5" />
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

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {activeTab === 'folders' ? (
          openFolderId ? (
            (() => {
              const opened = folders.find((f) => f.id === openFolderId);
              if (!opened) return null;
              return (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setOpenFolderId(null)}
                      className="flex items-center gap-1 text-xs font-bold text-[#15803D]"
                    >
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
                        <div
                          onClick={() => {
                            setPreviewSide('front');
                            setPreviewFolderCard(c);
                          }}
                          className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="h-11 w-11 rounded-lg bg-[#E2E8F0] overflow-hidden shrink-0 flex items-center justify-center">
                            {c.photo ? <img src={c.photo} alt={c.fullName} className="h-full w-full object-cover" /> : <span className="text-[9px] text-[#64748B]">Photo</span>}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#172B20] truncate">{c.fullName || 'Unnamed'}</p>
                            <p className="text-[11px] text-[#64748B] truncate">{c.classOrDesig || ''} {c.idNumber ? `| ${c.idNumber}` : ''}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setEditFolderCard(c);
                            setEditForm({
                              fullName: c.fullName || '',
                              father: c.father || '',
                              classOrDesig: c.classOrDesig || '',
                              section: c.section || '',
                              idNumber: c.idNumber || '',
                              phone: c.phone || '',
                              bloodGroup: c.bloodGroup || '',
                              address: c.address || '',
                            });
                          }}
                          className="p-1.5 text-[#15803D] hover:bg-[#F0FDF4] rounded-lg shrink-0"
                          title="Edit Card"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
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
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#172B20]">
                  <Folder className="h-4 w-4 text-[#15803D]" />
                  <span>My Folders ({folders.length})</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateFolder(true)}
                  className="rounded-lg border border-[#15803D] bg-white px-2.5 py-1 text-[11px] font-bold text-[#15803D] hover:bg-[#F0FDF4]"
                >
                  + Create Folder
                </button>
              </div>
              {folders.length === 0 ? (
                <div className="rounded-2xl bg-white p-8 text-center border border-[#E2E8F0]">
                  <p className="text-xs text-[#64748B]">No folders yet. Click "+ Create Folder" or use "Add to Folder" while creating a card.</p>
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
        ) : (
        <>
        <div className="flex items-center justify-between text-xs font-bold text-[#172B20]">
          <span>Total Cards : {generatedCards.length}</span>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleAll}
              className="h-4 w-4 accent-[#15803D] rounded"
            />
            Select All
          </label>
        </div>

        <div className="space-y-2.5">
          {myCards.map((card) => {
            const checked = cartIds.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => toggleOne(card.id)}
                className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => toggleOne(card.id)}
                  className="h-4 w-4 accent-[#15803D] rounded shrink-0"
                />
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/preview-card?id=${card.id}&view=1`);
                  }}
                  className="h-11 w-11 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] overflow-hidden flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {card.photo ? (
                    <img src={card.photo} alt={card.fullName} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-bold text-[#15803D]">{card.fullName.charAt(0)}</span>
                  )}
                </div>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/preview-card?id=${card.id}&view=1`);
                  }}
                  className="flex-1 min-w-0 cursor-pointer"
                >
                  <p className="text-sm font-bold text-[#172B20] truncate">{card.fullName}</p>
                  <p className="text-xs text-[#64748B]">
                    {card.classOrDesig} | {card.idNumber}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/enter-details?id=${card.id}`);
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
          })}
        </div>
          </>
        )}
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-2 shrink-0">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#172B20]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#15803D]" />
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              const selectedIds = myCards.filter((c) => cartIds.includes(c.id)).map((c) => c.id);
              if (selectedIds.length === 0) {
                alert('Please select a card first.');
                return;
              }
              if (selectedIds.length > 1) {
                alert('Please select only one card to make more cards.');
                return;
              }
              const selectedCard = generatedCards.find((c) => c.id === selectedIds[0]);
              if (selectedCard?.template) {
                setSelectedTemplate(selectedCard.template);
              } else if (selectedCard?.templateId && Array.isArray(templates)) {
                const tpl = templates.find((t) => t.id === selectedCard.templateId);
                if (tpl) setSelectedTemplate(tpl);
              }
              try {
                sessionStorage.removeItem('sr_cards_draft_details');
              } catch {
                // ignore
              }
              navigate('/enter-details?new=1');
            }}
            className="w-full flex items-center justify-center gap-1 rounded-xl border border-[#15803D] bg-[#F0FDF4] px-1.5 py-2.5 text-[9.5px] font-bold text-[#15803D] hover:bg-[#DCFCE7] transition-colors shadow-sm whitespace-nowrap overflow-hidden"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Select to Make More Cards</span>
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            if (activeTab === 'folders') {
              const chosenFolders = folders.filter((f) => selectedFolderIds.includes(f.id));
              const bulkCards = chosenFolders.flatMap((f) => f.cards || []);
              if (bulkCards.length === 0) {
                alert('Please select a folder that has at least one card.');
                return;
              }
              const compareKeys = ['fullName', 'father', 'classOrDesig', 'section', 'idNumber', 'phone', 'bloodGroup', 'address'];
              const cartCards = generatedCards.filter((c) => cartIds.includes(c.id));
              const newBulkCards = bulkCards.filter((bc) =>
                !cartCards.some((cc) =>
                  compareKeys.every((k) => String(cc?.[k] || '').trim() === String(bc?.[k] || '').trim())
                )
              );
              if (newBulkCards.length === 0) {
                alert('These cards are already in your cart!');
                return;
              }
              const addedIds = [];
              newBulkCards.forEach((c) => {
                const created = addCard({ ...c, id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, cartOnly: true });
                addedIds.push(created.id);
              });
              setCartIds((prev) => [...new Set([...prev, ...addedIds])]);
              navigate('/cart');
              return;
            }
            const selectedCount = myCards.filter((c) => cartIds.includes(c.id)).length;
            if (selectedCount === 0) {
              alert('Please select at least one card to add to cart.');
              return;
            }
            navigate('/cart');
          }}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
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

      {previewFolderCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[340px] rounded-2xl bg-white p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172B20]">Card Preview</h3>
              <button type="button" onClick={() => setPreviewFolderCard(null)} className="text-[#64748B]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewSide('front')}
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${previewSide === 'front' ? 'bg-[#15803D] text-white' : 'bg-[#F1F5F9] text-[#475569]'}`}
              >
                Front Side
              </button>
              <button
                type="button"
                onClick={() => setPreviewSide('back')}
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${previewSide === 'back' ? 'bg-[#15803D] text-white' : 'bg-[#F1F5F9] text-[#475569]'}`}
              >
                Back Side
              </button>
            </div>
            <div className="flex justify-center overflow-x-auto py-1">
              <IDCardPreview
                template={previewFolderCard.template || templates.find((t) => t.id === previewFolderCard.templateId) || templates[0]}
                cardData={previewFolderCard}
                side={previewSide}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  const c = previewFolderCard;
                  setPreviewFolderCard(null);
                  setEditFolderCard(c);
                  setEditForm({
                    fullName: c.fullName || '',
                    father: c.father || '',
                    classOrDesig: c.classOrDesig || '',
                    section: c.section || '',
                    idNumber: c.idNumber || '',
                    phone: c.phone || '',
                    bloodGroup: c.bloodGroup || '',
                    address: c.address || '',
                  });
                }}
                className="rounded-xl border border-[#15803D] bg-[#F0FDF4] py-2 text-xs font-bold text-[#15803D]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setPreviewFolderCard(null)}
                className="rounded-xl bg-[#15803D] py-2 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {editFolderCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[340px] rounded-2xl bg-white p-4 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172B20]">Edit Card Details</h3>
              <button type="button" onClick={() => setEditFolderCard(null)} className="text-[#64748B]">
                <X className="h-4 w-4" />
              </button>
            </div>
            {[
              ['fullName', 'Name'],
              ['father', 'Father'],
              ['classOrDesig', 'Class / Desig.'],
              ['section', 'Section'],
              ['idNumber', 'ID / Roll No.'],
              ['phone', 'Phone'],
              ['bloodGroup', 'Blood Group'],
              ['address', 'Address'],
            ].map(([key, label]) => (
              <div key={key} className="space-y-1">
                <label className="text-[11px] font-bold text-[#475569]">{label}</label>
                <input
                  type="text"
                  value={editForm[key] || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
                />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditFolderCard(null)}
                className="rounded-xl border border-[#E2E8F0] py-2.5 text-xs font-bold text-[#475569]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setConfirmFolderSave(true)}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmFolderSave && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[300px] rounded-2xl bg-white p-5 space-y-4 shadow-xl text-center">
            <h3 className="text-sm font-bold text-[#172B20]">Are you sure?</h3>
            <p className="text-xs text-[#64748B]">Do you want to save these changes?</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmFolderSave(false)}
                className="rounded-xl border border-[#E2E8F0] py-2 text-xs font-bold text-[#475569]"
              >
                No
              </button>
              <button
                type="button"
                onClick={() => {
                  if (openFolderId && editFolderCard) {
                    updateCardInFolder(openFolderId, editFolderCard.id, editForm);
                  }
                  setConfirmFolderSave(false);
                  setEditFolderCard(null);
                }}
                className="rounded-xl bg-[#15803D] py-2 text-xs font-bold text-white"
              >
                Yes, Save
              </button>
            </div>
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
                    removeCard(deleteTarget.id);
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
