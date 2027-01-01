import { createContext, useContext, useState, useEffect } from 'react';
import { templatesData } from '../data/templatesData';

const DB_NAME = 'sr_cards_db';
const STORE_NAME = 'kv';

function idbGet(key) {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(STORE_NAME, 'readonly');
        const getReq = tx.objectStore(STORE_NAME).get(key);
        getReq.onsuccess = () => resolve(getReq.result ?? null);
        getReq.onerror = () => resolve(null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function idbSet(key, val) {
  try {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => {
      const tx = req.result.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(val, key);
    };
  } catch {
    // ignore
  }
}

const AppContext = createContext(null);

export const TEMPLATES = templatesData;

const INITIAL_CARDS = [];

const INITIAL_ORDERS = [
  { id: 'SRC25080034', cardCount: 3, amount: 140, status: 'Processing', date: '12 Aug 2026, 11:20 AM', templateName: 'SR School Template' },
  { id: 'SRC25080021', cardCount: 10, amount: 300, status: 'Completed', date: '08 Aug 2026, 04:15 PM', templateName: 'SR School Template' },
  { id: 'SRC25080010', cardCount: 5, amount: 200, status: 'Completed', date: '01 Aug 2026, 10:05 AM', templateName: 'SR College Blue' },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [templates, setTemplates] = useState(() => {
    try {
      const saved = localStorage.getItem('srcards_templates_v2');
      const statusRaw = localStorage.getItem('srcards_template_status_v2');
      const status = statusRaw ? JSON.parse(statusRaw) : {};
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.filter((t) => status[t.id] !== false);
        }
      }
    } catch {
      // ignore
    }
    return TEMPLATES;
  });
  const [selectedTemplate, setSelectedTemplateState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_selected_template');
      return saved ? JSON.parse(saved) : TEMPLATES[0];
    } catch {
      return TEMPLATES[0];
    }
  });

  useEffect(() => {
    fetch('/api/state', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const state = data?.ok ? data.state : null;
        const list = state?.srcards_templates_v2;
        const status = state?.srcards_template_status_v2 || {};
        if (Array.isArray(list) && list.length > 0) {
          const REMOVED_OLD_IDS = new Set(['tpl-01', 'tpl-02', 'tpl-03', 'tpl-04', 'tpl-05', 'tpl-06', 'tpl-07', 'tpl-08', 'tpl-09', 'tpl-10', 'tpl-11', 'tpl-12', 'tpl-13', 'tpl-14', 'tpl-15']);
          const filtered = list.filter((t) => status[t.id] !== false && !REMOVED_OLD_IDS.has(t.id));
          const builtInExtras = TEMPLATES.filter((t) => (t.svgTemplateId || t.isCustomBuiltIn) && !filtered.some((f) => f.id === t.id));
          setTemplates([...filtered, ...builtInExtras]);
        }
      })
      .catch(() => { });
  }, []);

  const setSelectedTemplate = (tpl) => {
    if (tpl?.id && tpl.id !== selectedTemplate?.id) {
      try {
        sessionStorage.removeItem('sr_cards_draft_details');
      } catch {
        // ignore
      }
    }
    setSelectedTemplateState(tpl);
    try {
      localStorage.setItem('sr_app_selected_template', JSON.stringify(tpl));
    } catch {
      // ignore storage quota errors
    }
    idbSet('sr_app_selected_template', tpl);
  };
  const [generatedCards, setGeneratedCardsState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_generated_cards');
      return saved ? JSON.parse(saved) : INITIAL_CARDS;
    } catch {
      return INITIAL_CARDS;
    }
  });

  useEffect(() => {
    idbGet('sr_app_selected_template').then((saved) => {
      if (saved && saved.id) setSelectedTemplateState(saved);
    });
  }, []);

  useEffect(() => {
    idbGet('sr_app_generated_cards').then((saved) => {
      if (Array.isArray(saved) && saved.length > 0) {
        setGeneratedCardsState(saved);
      }
    });
  }, []);

  const setGeneratedCards = (updater) => {
    setGeneratedCardsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      idbSet('sr_app_generated_cards', next);
      try {
        localStorage.setItem('sr_app_generated_cards', JSON.stringify(next));
      } catch {
        // ignore quota error; IndexedDB holds full data
      }
      return next;
    });
  };
  const [cartIds, setCartIdsState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_cart_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const setCartIds = (updater) => {
    setCartIdsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('sr_app_cart_ids', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };
  const [orders, setOrdersState] = useState(INITIAL_ORDERS);
  useEffect(() => {
    idbGet('sr_app_orders').then((saved) => {
      if (Array.isArray(saved) && saved.length > 0) setOrdersState(saved);
    });
    fetch('/api/state', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const remoteOrders = data?.ok ? data?.state?.srcards_orders_v1 : null;
        if (Array.isArray(remoteOrders) && remoteOrders.length > 0) {
          setOrdersState(remoteOrders);
          idbSet('sr_app_orders', remoteOrders);
        }
      })
      .catch(() => { });
  }, []);
  const setOrders = (updater) => {
    setOrdersState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      idbSet('sr_app_orders', next);
      fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'srcards_orders_v1', value: next }),
      }).catch(() => { });
      return next;
    });
  };
  const [lastOrder, setLastOrder] = useState(INITIAL_ORDERS[0]);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('sr_app_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sr_app_user');
  };

  const addCard = (card) => {
    const newCard = { ...card, id: card.id || `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` };
    setGeneratedCards((prev) => [newCard, ...prev]);
    return newCard;
  };

  const updateCard = (id, patch) => {
    setGeneratedCards((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeCard = (id) => {
    setGeneratedCards((prev) => prev.filter((c) => c.id !== id));
    setCartIds((prev) => prev.filter((x) => x !== id));
  };

  const placeOrder = (amount, count) => {
    const orderedCards = generatedCards.filter((c) => cartIds.includes(c.id));
    const newOrder = {
      id: `SRC${Math.floor(10000000 + Math.random() * 90000000)}`,
      cardCount: count,
      amount,
      status: 'Processing',
      date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      templateName: selectedTemplate.name,
      template: selectedTemplate,
      cards: orderedCards.length > 0 ? orderedCards : generatedCards.slice(0, count),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCartIds([]);
    setGeneratedCards((prev) => prev.filter((c) => !cartIds.includes(c.id) || !c.cartOnly));
    return newOrder;
  };

  const [folders, setFolders] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_folders_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    idbGet('sr_app_folders_v1').then((saved) => {
      if (Array.isArray(saved) && saved.length > 0) setFolders(saved);
    });
  }, []);

  useEffect(() => {
    idbSet('sr_app_folders_v1', folders);
    try {
      localStorage.setItem('sr_app_folders_v1', JSON.stringify(folders));
    } catch {
      // ignore
    }
  }, [folders]);

  const createFolder = (name) => {
    const trimmed = String(name || '').trim();
    if (!trimmed) return null;
    const newFolder = { id: `fld-${Date.now()}`, name: trimmed, cards: [] };
    setFolders((prev) => [newFolder, ...prev]);
    return newFolder;
  };

  const renameFolder = (folderId, newName) => {
    const trimmed = String(newName || '').trim();
    if (!trimmed) return;
    setFolders((prev) => prev.map((f) => (f.id === folderId ? { ...f, name: trimmed } : f)));
  };

  const addCardToFolder = (folderId, card) => {
    setFolders((prev) =>
      prev.map((f) => (f.id === folderId ? { ...f, cards: [...(f.cards || []), card] } : f))
    );
  };

  const updateCardInFolder = (folderId, cardId, updatedCard) => {
    setFolders((prev) =>
      prev.map((f) =>
        f.id === folderId
          ? { ...f, cards: (f.cards || []).map((c) => (c.id === cardId ? { ...c, ...updatedCard } : c)) }
          : f
      )
    );
  };

  const removeCardFromFolder = (folderId, cardId) => {
    setFolders((prev) =>
      prev.map((f) =>
        f.id === folderId ? { ...f, cards: (f.cards || []).filter((c) => c.id !== cardId) } : f
      )
    );
  };

  const removeFolder = (folderId) => {
    setFolders((prev) => prev.filter((f) => f.id !== folderId));
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o)));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        templates,
        selectedTemplate,
        setSelectedTemplate,
        generatedCards,
        addCard,
        updateCard,
        removeCard,
        cartIds,
        setCartIds,
        orders,
        lastOrder,
        placeOrder,
        cancelOrder,
        folders,
        createFolder,
        renameFolder,
        addCardToFolder,
        updateCardInFolder,
        removeCardFromFolder,
        removeFolder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
