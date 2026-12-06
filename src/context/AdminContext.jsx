import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { fetchRemoteState, saveRemoteKey } from '../utils/apiSync';
import {
  DEFAULT_ADMIN_ACCOUNT,
  ADMIN_DEMO_PASSWORD,
  DEFAULT_ADMIN_USERS,
  DEFAULT_ADMIN_ORDERS,
  DEFAULT_ENQUIRIES,
  DEFAULT_BANNERS,
  DEFAULT_CMS_CONTENT,
} from '../data/adminSampleData';
import { templatesData } from '../data/templatesData';
import { servicesData } from '../data/servicesData';
import { pricingData as defaultPricingData } from '../data/pricingData';

const AdminContext = createContext(null);

const KEYS = {
  ADMIN_SESSION: 'srcards_admin_session_v1',
  ADMIN_PASSWORD: 'srcards_admin_password_v1',
  USERS: 'srcards_users_v1',
  ORDERS: 'srcards_orders_v1',
  ENQUIRIES: 'srcards_enquiries_v1',
  TEMPLATES: 'srcards_templates_v2',
  TEMPLATE_STATUS: 'srcards_template_status_v2',
  SERVICES: 'srcards_services_v1',
  BANNERS: 'srcards_banners_v1',
  PRICING: 'srcards_pricing_v1',
  CMS: 'srcards_cms_v1',
};

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AdminProvider({ children }) {
  const [adminSession, setAdminSession] = useState(() => readLS(KEYS.ADMIN_SESSION, null));
  const [adminPassword, setAdminPassword] = useState(() =>
    readLS(KEYS.ADMIN_PASSWORD, ADMIN_DEMO_PASSWORD)
  );

  // Shared platform records
  const [users, setUsers] = useState(() => {
    const stored = readLS(KEYS.USERS, null);
    if (!stored || stored.length <= 1) {
      return DEFAULT_ADMIN_USERS;
    }
    return stored.map((u) => ({
      registeredAt: u.registeredAt || '01 Dec 2026',
      status: u.status || 'Active',
      institutionName: u.institutionName || u.institution?.name || 'Registered Institution',
      institution: u.institution || {
        name: u.institutionName || 'Registered Institution',
        tagline: 'Excellence & Identity',
        address: 'Address pending update',
        studentsCount: '100+ Members',
      },
      ...u,
    }));
  });

  const [orders, setOrders] = useState(() => readLS(KEYS.ORDERS, DEFAULT_ADMIN_ORDERS));
  const [enquiries, setEnquiries] = useState(() => readLS(KEYS.ENQUIRIES, DEFAULT_ENQUIRIES));
  const [templates, setTemplates] = useState(() => readLS(KEYS.TEMPLATES, templatesData));
  const [services, setServices] = useState(() => readLS(KEYS.SERVICES, servicesData));
  const [templateStatus, setTemplateStatus] = useState(() =>
    readLS(
      KEYS.TEMPLATE_STATUS,
      Object.fromEntries(templatesData.map((t) => [t.id, true]))
    )
  );
  const [banners, setBanners] = useState(() => readLS(KEYS.BANNERS, DEFAULT_BANNERS));
  const [pricingConfig, setPricingConfig] = useState(() =>
    readLS(KEYS.PRICING, {
      ...defaultPricingData,
      taxPercent: 18,
      basePricePerCard: 120,
      freeDeliveryThreshold: 100,
    })
  );
  const [cmsContent, setCmsContent] = useState(() => readLS(KEYS.CMS, DEFAULT_CMS_CONTENT));

  const remoteHydratedRef = useRef(false);
  const hydratingRef = useRef(false);

  useEffect(() => {
    let active = true;
    const loadRemote = async () => {
      const remote = await fetchRemoteState();
      if (!active) return;
      if (remote) {
        hydratingRef.current = true;
        if (Array.isArray(remote[KEYS.USERS])) setUsers(remote[KEYS.USERS]);
        if (Array.isArray(remote[KEYS.ORDERS])) setOrders(remote[KEYS.ORDERS]);
        if (Array.isArray(remote[KEYS.ENQUIRIES])) setEnquiries(remote[KEYS.ENQUIRIES]);
        if (Array.isArray(remote[KEYS.TEMPLATES])) setTemplates(remote[KEYS.TEMPLATES]);
        if (Array.isArray(remote[KEYS.SERVICES])) setServices(remote[KEYS.SERVICES]);
        if (remote[KEYS.TEMPLATE_STATUS]) setTemplateStatus(remote[KEYS.TEMPLATE_STATUS]);
        if (Array.isArray(remote[KEYS.BANNERS])) setBanners(remote[KEYS.BANNERS]);
        if (remote[KEYS.PRICING]) setPricingConfig(remote[KEYS.PRICING]);
        if (remote[KEYS.CMS]) setCmsContent(remote[KEYS.CMS]);
        setTimeout(() => {
          hydratingRef.current = false;
        }, 0);
      }
      remoteHydratedRef.current = true;
    };

    loadRemote();
    const onFocus = () => loadRemote();
    window.addEventListener('focus', onFocus);
    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  useEffect(() => {
    if (adminSession) {
      localStorage.setItem(KEYS.ADMIN_SESSION, JSON.stringify(adminSession));
    } else {
      localStorage.removeItem(KEYS.ADMIN_SESSION);
    }
  }, [adminSession]);

  useEffect(() => {
    localStorage.setItem(KEYS.ADMIN_PASSWORD, JSON.stringify(adminPassword));
  }, [adminPassword]);

  useEffect(() => {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.USERS, users);
  }, [users]);

  useEffect(() => {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(KEYS.ENQUIRIES, JSON.stringify(enquiries));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.ENQUIRIES, enquiries);
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem(KEYS.TEMPLATES, JSON.stringify(templates));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.TEMPLATES, templates);
  }, [templates]);

  useEffect(() => {
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(services));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.SERVICES, services);
  }, [services]);

  useEffect(() => {
    localStorage.setItem(KEYS.TEMPLATE_STATUS, JSON.stringify(templateStatus));
    if (remoteHydratedRef.current && !hydratingRef.current) saveRemoteKey(KEYS.TEMPLATE_STATUS, templateStatus);
  }, [templateStatus]);

  useEffect(() => {
    localStorage.setItem(KEYS.BANNERS, JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem(KEYS.PRICING, JSON.stringify(pricingConfig));
  }, [pricingConfig]);

  useEffect(() => {
    localStorage.setItem(KEYS.CMS, JSON.stringify(cmsContent));
  }, [cmsContent]);

  // Admin Auth
  const loginAdmin = ({ identifier, password }) => {
    const clean = identifier.trim().toLowerCase();
    if (
      clean !== DEFAULT_ADMIN_ACCOUNT.email.toLowerCase() &&
      clean !== DEFAULT_ADMIN_ACCOUNT.username.toLowerCase()
    ) {
      return { ok: false, error: 'Unauthorised admin email or username.' };
    }
    if (password !== adminPassword) {
      return { ok: false, error: 'Invalid administrator password.' };
    }
    const session = {
      ...DEFAULT_ADMIN_ACCOUNT,
      loggedInAt: new Date().toISOString(),
    };
    setAdminSession(session);
    return { ok: true, admin: session };
  };

  const logoutAdmin = () => {
    setAdminSession(null);
  };

  const resetAdminPassword = (identifier, newPass) => {
    const clean = identifier.trim().toLowerCase();
    if (
      clean !== DEFAULT_ADMIN_ACCOUNT.email.toLowerCase() &&
      clean !== DEFAULT_ADMIN_ACCOUNT.username.toLowerCase()
    ) {
      return false;
    }
    setAdminPassword(newPass);
    return true;
  };

  // User & Institution CRUD
  const addAdminUser = (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: userData.fullName.trim(),
      institutionName: userData.institutionName.trim(),
      email: userData.email.trim().toLowerCase(),
      mobile: userData.mobile.replace(/[^0-9]/g, ''),
      password: userData.password || 'Password@123',
      registeredAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Active',
      role: userData.role || 'Institution Member',
      bio: 'Added by SR CARDS Administrator.',
      institution: {
        name: userData.institutionName.trim(),
        tagline: userData.tagline || '',
        address: userData.address || '',
        studentsCount: userData.studentsCount || '100+ Members',
      },
    };
    setUsers((prev) => [newUser, ...prev]);
  };

  const updateAdminUser = (id, updates) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        return {
          ...u,
          ...updates,
          institution: updates.institution
            ? { ...u.institution, ...updates.institution }
            : u.institution,
        };
      })
    );
  };

  const toggleUserBlock = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Blocked' ? 'Active' : 'Blocked' } : u
      )
    );
  };

  // Order, Printing, Dispatch, Payment Actions
  const updateOrder = (orderId, updates) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, ...updates } : o))
    );
  };

  const addOrder = (orderPayload) => {
    setOrders((prev) => {
      if (prev.some((o) => o.orderId === orderPayload.orderId)) return prev;
      return [orderPayload, ...prev];
    });
  };

  // Templates Management (Add, Edit, Delete, Enable/Disable)
  const toggleTemplateStatus = (templateId) => {
    setTemplateStatus((prev) => ({
      ...prev,
      [templateId]: prev[templateId] === false ? true : false,
    }));
  };

  const addTemplate = (tplData) => {
    const id = `tpl-${Date.now()}`;
    const newTpl = {
      id,
      name: tplData.name.trim(),
      orientation: tplData.orientation || 'Horizontal',
      category: tplData.category || 'School',
      variant: 'classic',
      cardImage: tplData.cardImage || '',
      photo: '/images/portraits/student-boy-1.jpg',
      description: tplData.description.trim(),
      headerBg: 'bg-gradient-to-r from-[#14532D] to-[#15803D]',
      accentColor: '#15803D',
      badgeBg: 'bg-[#DCFCE7] text-[#14532D]',
      featuredOnHome: true,
      sampleData: {
        org: tplData.org?.trim() || 'SR CARDS Institution',
        personName: tplData.personName?.trim() || 'Sample Member',
        idLabel: 'ID No.',
        idNumber: tplData.idNumber?.trim() || 'SR2026001',
        field1Label: 'Department',
        field1Value: tplData.category || 'General',
        field2Label: 'Valid Thru',
        field2Value: '2026-27',
        footerText: `${(tplData.category || 'ID').toUpperCase()} CARD`,
        initials: (tplData.personName || 'SR').slice(0, 2).toUpperCase(),
      },
    };
    setTemplates((prev) => [newTpl, ...prev]);
    setTemplateStatus((prev) => ({ ...prev, [id]: true }));
  };

  const updateTemplate = (id, updates) => {
    setTemplates((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return {
          ...t,
          name: updates.name?.trim() ?? t.name,
          orientation: updates.orientation ?? t.orientation,
          category: updates.category ?? t.category,
          description: updates.description?.trim() ?? t.description,
          cardImage: updates.cardImage !== undefined ? updates.cardImage : t.cardImage,
          sampleData: {
            ...t.sampleData,
            org: updates.org?.trim() || t.sampleData.org,
            personName: updates.personName?.trim() || t.sampleData.personName,
            idNumber: updates.idNumber?.trim() || t.sampleData.idNumber,
          },
        };
      })
    );
  };

  const deleteTemplate = (id) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    setTemplateStatus((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // Banners Management (Add, Edit, Delete)
  const addBanner = (bannerData) => {
    const newBanner = {
      id: `banner-${Date.now()}`,
      badge: bannerData.badge.trim(),
      title: bannerData.title.trim(),
      description: bannerData.description.trim(),
      ctaLabel: bannerData.ctaLabel.trim() || 'Explore Templates',
      ctaTo: bannerData.ctaTo || '/templates',
      image: bannerData.image || '/images/cards/school-id.jpg',
      imageAlt: bannerData.title.trim(),
    };
    setBanners((prev) => [...prev, newBanner]);
  };

  const updateBanner = (id, updates) => {
    setBanners((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              ...updates,
              imageAlt: updates.title || b.imageAlt,
            }
          : b
      )
    );
  };

  const deleteBanner = (id) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
  };

  // Services Management (Add, Edit, Delete)
  const addService = (svcData) => {
    const newSvc = {
      id: `svc-${Date.now()}`,
      title: svcData.title.trim(),
      description: svcData.description.trim(),
      homeDescription: svcData.description.trim(),
      icon: svcData.icon || 'CreditCard',
      image: svcData.image || '',
      accent: 'from-emerald-600 to-green-800',
      badge: svcData.badge?.trim() || 'Custom',
      featuredOnHome: Boolean(svcData.featuredOnHome),
    };
    setServices((prev) => [newSvc, ...prev]);
  };

  const updateService = (id, updates) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              ...updates,
              title: updates.title?.trim() ?? s.title,
              description: updates.description?.trim() ?? s.description,
              homeDescription: updates.description?.trim() ?? s.homeDescription,
              badge: updates.badge?.trim() ?? s.badge,
            }
          : s
      )
    );
  };

  const deleteService = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  // Enquiries
  const addEnquiry = (enquiry) => {
    const item = {
      id: `enq-${Date.now()}`,
      ...enquiry,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'New',
    };
    setEnquiries((prev) => [item, ...prev]);
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  return (
    <AdminContext.Provider
      value={{
        adminSession,
        users,
        orders,
        enquiries,
        templates,
        services,
        templateStatus,
        banners,
        pricingConfig,
        cmsContent,
        loginAdmin,
        logoutAdmin,
        resetAdminPassword,
        addAdminUser,
        updateAdminUser,
        toggleUserBlock,
        addOrder,
        updateOrder,
        toggleTemplateStatus,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        addService,
        updateService,
        deleteService,
        addBanner,
        updateBanner,
        deleteBanner,
        setPricingConfig,
        setCmsContent,
        addEnquiry,
        updateEnquiryStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used inside AdminProvider');
  }
  return ctx;
}
