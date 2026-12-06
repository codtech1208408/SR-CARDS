import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchRemoteState, saveRemoteKey } from '../utils/apiSync';
import {
  DEFAULT_DEMO_USER,
  DEFAULT_INSTITUTION,
  DEFAULT_ADDRESSES,
  DEFAULT_SAVED_CARDS,
  DEFAULT_ORDERS,
  DEFAULT_ACTIVITIES,
} from '../data/accountSampleData';

const AuthContext = createContext(null);

const STORAGE_KEYS = {
  USERS: 'srcards_users_v1',
  SESSION: 'srcards_session_v1',
  INSTITUTION: 'srcards_institution_v1',
  ADDRESSES: 'srcards_addresses_v1',
  SAVED_CARDS: 'srcards_saved_cards_v1',
  MASTER_DESIGNS: 'srcards_master_designs_v1',
  ORDERS: 'srcards_orders_v1',
  ACTIVITIES: 'srcards_activities_v1',
  SETTINGS: 'srcards_settings_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage(STORAGE_KEYS.USERS, [DEFAULT_DEMO_USER]));
  const [currentUser, setCurrentUser] = useState(() => readStorage(STORAGE_KEYS.SESSION, null));
  const [institution, setInstitution] = useState(() =>
    readStorage(STORAGE_KEYS.INSTITUTION, DEFAULT_INSTITUTION)
  );
  const [addresses, setAddresses] = useState(() =>
    readStorage(STORAGE_KEYS.ADDRESSES, DEFAULT_ADDRESSES)
  );
  const [savedCards, setSavedCards] = useState(() =>
    readStorage(STORAGE_KEYS.SAVED_CARDS, DEFAULT_SAVED_CARDS)
  );
  const [masterDesigns, setMasterDesigns] = useState(() =>
    readStorage(STORAGE_KEYS.MASTER_DESIGNS, [])
  );
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS));
  const [activities, setActivities] = useState(() =>
    readStorage(STORAGE_KEYS.ACTIVITIES, DEFAULT_ACTIVITIES)
  );
  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.SETTINGS, {
      emailAlerts: true,
      smsAlerts: true,
      whatsappAlerts: true,
    })
  );

  const remoteHydratedRef = useRef(false);
  const hydratingRef = useRef(false);

  useEffect(() => {
    let active = true;
    const loadRemote = async () => {
      const remote = await fetchRemoteState();
      if (!active) return;
      if (remote) {
        hydratingRef.current = true;
        if (Array.isArray(remote[STORAGE_KEYS.USERS])) setUsers(remote[STORAGE_KEYS.USERS]);
        else saveRemoteKey(STORAGE_KEYS.USERS, users);
        if (Array.isArray(remote[STORAGE_KEYS.ORDERS])) setOrders(remote[STORAGE_KEYS.ORDERS]);
        else saveRemoteKey(STORAGE_KEYS.ORDERS, orders);
        if (Array.isArray(remote[STORAGE_KEYS.ADDRESSES])) setAddresses(remote[STORAGE_KEYS.ADDRESSES]);
        else saveRemoteKey(STORAGE_KEYS.ADDRESSES, addresses);
        if (Array.isArray(remote[STORAGE_KEYS.SAVED_CARDS])) setSavedCards(remote[STORAGE_KEYS.SAVED_CARDS]);
        else saveRemoteKey(STORAGE_KEYS.SAVED_CARDS, savedCards);
        if (Array.isArray(remote[STORAGE_KEYS.MASTER_DESIGNS])) setMasterDesigns(remote[STORAGE_KEYS.MASTER_DESIGNS]);
        else saveRemoteKey(STORAGE_KEYS.MASTER_DESIGNS, masterDesigns);
        if (Array.isArray(remote[STORAGE_KEYS.ACTIVITIES])) setActivities(remote[STORAGE_KEYS.ACTIVITIES]);
        if (remote[STORAGE_KEYS.INSTITUTION]) setInstitution(remote[STORAGE_KEYS.INSTITUTION]);
        setTimeout(() => {
          hydratingRef.current = false;
        }, 0);
      }
      remoteHydratedRef.current = true;
    };

    loadRemote();
    const onFocus = () => loadRemote();
    const syncFromStorage = () => {
      setUsers(readStorage(STORAGE_KEYS.USERS, [DEFAULT_DEMO_USER]));
      setOrders(readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS));
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.USERS, users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INSTITUTION, JSON.stringify(institution));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.INSTITUTION, institution);
  }, [institution]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.ADDRESSES, addresses);
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_CARDS, JSON.stringify(savedCards));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.SAVED_CARDS, savedCards);
  }, [savedCards]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MASTER_DESIGNS, JSON.stringify(masterDesigns));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.MASTER_DESIGNS, masterDesigns);
  }, [masterDesigns]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(STORAGE_KEYS.ACTIVITIES, activities);
  }, [activities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  const addActivity = (title, type = 'general') => {
    const newItem = {
      id: `act-${Date.now()}`,
      title,
      time: 'Just now',
      type,
    };
    setActivities((prev) => [newItem, ...prev.slice(0, 9)]);
  };

  const normalizeMobile = (val) => val.replace(/[^0-9]/g, '');

  const registerUser = ({ fullName, email, mobile, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanMobile = normalizeMobile(mobile);

    const exists = users.find(
      (u) =>
        (cleanEmail && u.email.toLowerCase() === cleanEmail) ||
        (cleanMobile && normalizeMobile(u.mobile) === cleanMobile)
    );
    if (exists) {
      return { ok: false, error: 'An account with this email or mobile number already exists.' };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: cleanEmail,
      mobile: cleanMobile,
      password,
      role: 'Institution Member',
      bio: 'Using SR CARDS for organisation ID card management.',
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    addActivity(`Registered account for ${newUser.fullName}`, 'profile');
    return { ok: true, user: newUser };
  };

  const loginUser = ({ identifier, password }) => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhone = normalizeMobile(identifier);

    const found = users.find(
      (u) =>
        (cleanId && u.email.toLowerCase() === cleanId) ||
        (cleanPhone && normalizeMobile(u.mobile) === cleanPhone)
    );

    if (!found) {
      return { ok: false, error: 'No account found with that email or mobile number.' };
    }
    if (found.status === 'Blocked') {
      return { ok: false, error: 'This account has been blocked. Please contact support.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }

    setCurrentUser(found);
    addActivity('Signed in to SR CARDS dashboard', 'profile');
    return { ok: true, user: found };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const findAccountByIdentifier = (identifier) => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhone = normalizeMobile(identifier);
    return users.find(
      (u) =>
        (cleanId && u.email.toLowerCase() === cleanId) ||
        (cleanPhone && normalizeMobile(u.mobile) === cleanPhone)
    );
  };

  const resetUserPassword = (identifier, newPassword) => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhone = normalizeMobile(identifier);
    let updated = false;

    setUsers((prev) =>
      prev.map((u) => {
        if (
          (cleanId && u.email.toLowerCase() === cleanId) ||
          (cleanPhone && normalizeMobile(u.mobile) === cleanPhone)
        ) {
          updated = true;
          return { ...u, password: newPassword };
        }
        return u;
      })
    );

    if (
      currentUser &&
      ((cleanId && currentUser.email.toLowerCase() === cleanId) ||
        (cleanPhone && normalizeMobile(currentUser.mobile) === cleanPhone))
    ) {
      setCurrentUser((prev) => ({ ...prev, password: newPassword }));
    }

    return updated;
  };

  const updateProfile = (updates) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    addActivity('Updated personal profile information', 'profile');
  };

  const updateInstitution = (updates) => {
    setInstitution((prev) => ({ ...prev, ...updates }));
    addActivity(`Updated institution details (${updates.name || institution.name})`, 'institution');
  };

  const addAddress = (addr) => {
    const newAddr = {
      ...addr,
      id: `addr-${Date.now()}`,
      isSelected: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, newAddr]);
    addActivity(`Added delivery address for ${addr.recipientName}`, 'address');
    return newAddr;
  };

  const updateAddress = (id, updates) => {
    setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
    addActivity('Updated delivery address', 'address');
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isSelected)) {
        remaining[0] = { ...remaining[0], isSelected: true };
      }
      return remaining;
    });
    addActivity('Removed a delivery address', 'address');
  };

  const selectAddress = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isSelected: a.id === id })));
    addActivity('Selected default delivery address', 'address');
  };

  const addSavedCard = (card) => {
    const newCard = {
      ...card,
      id: card.id || `saved-${Date.now()}`,
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSavedCards((prev) => {
      const exists = prev.some((c) => c.id === newCard.id);
      return exists ? prev.map((c) => (c.id === newCard.id ? newCard : c)) : [newCard, ...prev];
    });
    addActivity(
      `Saved ID card draft for ${card.sampleData?.personName || 'New Card'}`,
      'card'
    );
    return newCard;
  };

  const deleteSavedCard = (id) => {
    setSavedCards((prev) => prev.filter((c) => c.id !== id));
    addActivity('Removed a saved ID card draft', 'card');
  };

  const saveMasterDesign = (design) => {
    const item = {
      ...design,
      id: design.id || `dsn-${Date.now()}`,
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setMasterDesigns((prev) => {
      const exists = prev.some((d) => d.id === item.id);
      return exists ? prev.map((d) => (d.id === item.id ? item : d)) : [item, ...prev];
    });
    addActivity(`Saved master template "${item.name}"`, 'card');
    return item;
  };

  const deleteMasterDesign = (id) => {
    setMasterDesigns((prev) => prev.filter((d) => d.id !== id));
    addActivity('Deleted a saved master template', 'card');
  };

  const placeCombinedOrder = (orderPayload) => {
    const newOrder = {
      ...orderPayload,
      orderId: orderPayload.orderId || `ORD-2026-${Math.floor(1100 + Math.random() * 8899)}`,
      orderDate:
        orderPayload.orderDate ||
        new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      isoDate: orderPayload.isoDate || new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    addActivity(
      `Placed combined order ${newOrder.orderId} (${newOrder.cardCount} cards)`,
      'order'
    );
    return newOrder;
  };

  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    addActivity('Updated account notification settings', 'profile');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        institution,
        addresses,
        savedCards,
        masterDesigns,
        orders,
        activities,
        settings,
        registerUser,
        loginUser,
        logoutUser,
        findAccountByIdentifier,
        resetUserPassword,
        updateProfile,
        updateInstitution,
        addAddress,
        updateAddress,
        deleteAddress,
        selectAddress,
        addSavedCard,
        deleteSavedCard,
        saveMasterDesign,
        deleteMasterDesign,
        placeCombinedOrder,
        updateSettings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
