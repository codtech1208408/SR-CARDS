import { createContext, useContext, useState, useEffect } from 'react';
import { templatesData } from '../data/templatesData';

const AppContext = createContext(null);

export const TEMPLATES = templatesData;

const INITIAL_CARDS = [
  { id: 'c1', fullName: 'Ananya Reddy', classOrDesig: 'X-A', idNumber: 'SR1001', department: 'Student', organization: 'SR School Senior Secondary', photo: '' },
  { id: 'c2', fullName: 'Karthik Varma', classOrDesig: 'X-A', idNumber: 'SR1002', department: 'Student', organization: 'SR School Senior Secondary', photo: '' },
  { id: 'c3', fullName: 'Divya Sree', classOrDesig: 'X-A', idNumber: 'SR1003', department: 'Student', organization: 'SR School Senior Secondary', photo: '' },
];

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
  const [templates, setTemplates] = useState(TEMPLATES);
  const [selectedTemplate, setSelectedTemplateState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_selected_template');
      return saved ? JSON.parse(saved) : TEMPLATES[0];
    } catch {
      return TEMPLATES[0];
    }
  });

  useEffect(() => {
    fetch('/api/templates')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.templates;
        if (Array.isArray(list) && list.length > 0) {
          setTemplates(list);
        }
      })
      .catch(() => {});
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
  };
  const [generatedCards, setGeneratedCardsState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_generated_cards');
      return saved ? JSON.parse(saved) : INITIAL_CARDS;
    } catch {
      return INITIAL_CARDS;
    }
  });
  const setGeneratedCards = (updater) => {
    setGeneratedCardsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('sr_app_generated_cards', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };
  const [cartIds, setCartIds] = useState(['c1', 'c2', 'c3']);
  const [orders, setOrdersState] = useState(() => {
    try {
      const saved = localStorage.getItem('sr_app_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });
  const setOrders = (updater) => {
    setOrdersState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('sr_app_orders', JSON.stringify(next));
      } catch {
        // ignore
      }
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
    const newCard = { ...card, id: `c_${Date.now()}` };
    setGeneratedCards((prev) => [newCard, ...prev]);
    setCartIds((prev) => [newCard.id, ...prev]);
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
    return newOrder;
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
