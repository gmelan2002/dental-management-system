// demo-db.js - Local Server Portfolio Demo Store (localStorage)
(function () {
  const STORAGE_KEY = "VJ_DMS_LOCAL_DEMO_V1";

  const seedData = {
    sessionUser: {
      uid: "demo-superadmin-1",
      name: "HQ Admin",
      email: "admin@vjdental-demo.local",
      role: "superadmin",
      branchId: "salem"
    },
    branches: [
      { id: "salem", name: "Salem" },
      { id: "chennai", name: "Chennai" }
    ],
    users: [
      { id: "u1", name: "HQ Admin", email: "admin@vjdental-demo.local", role: "superadmin", branchId: "all", status: "Active" },
      { id: "d1", name: "Dr. Karthik", email: "karthik@vjdental-demo.local", role: "doctor", degree: "MDS (Orthodontics)", branchId: "salem", status: "Active" },
      { id: "d2", name: "Dr. Meera", email: "meera@vjdental-demo.local", role: "doctor", degree: "BDS, Implantologist", branchId: "chennai", status: "Active" }
    ],
    patients: [
      { id: "vjds-s-2026-11-001", name: "Aravind Kumar", phone: "9876543210", age: 27, address: "Fairlands, Salem", branchId: "salem", status: "Active" },
      { id: "vjds-c-2026-11-001", name: "Divya Priya", phone: "9876543211", age: 24, address: "Anna Nagar, Chennai", branchId: "chennai", status: "Active" }
    ],
    leads: [
      { id: "l1", name: "Aravind Kumar", phone: "9876543210", concern: "Clear aligner consultation", category: "Aligner", source: "Google", branchId: "salem", status: "Pending", notes: "Requested evening callback", timestamp: Date.now() - 3600000 },
      { id: "l2", name: "Divya Priya", phone: "9876543211", concern: "Missing molar implant", category: "Implant", source: "Instagram", branchId: "chennai", status: "Appointed", notes: "Slot booked", timestamp: Date.now() - 7200000 }
    ],
    appointments: [
      { id: "a1", patientId: "vjds-s-2026-11-001", patientName: "Aravind Kumar", patientPhone: "9876543210", doctorId: "d1", branchId: "salem", date: new Date().toISOString().split("T")[0], time: "10:30", status: "Pending" }
    ],
    aligners: [
      { id: "al1", patientName: "Aravind Kumar", startDate: new Date(Date.now() - 15 * 86400000).toISOString().split("T")[0], nextChangeDate: new Date().toISOString().split("T")[0], upperTrays: 18, lowerTrays: 18, totalTrays: 18, currentTray: 1, branchId: "salem" }
    ],
    billings: [
      { id: "b1", patientId: "vjds-s-2026-11-001", patientName: "Aravind Kumar", branchId: "salem", date: new Date().toISOString().split("T")[0], services: ["Consultation", "Scaling"], amounts: [500, 1500], total: 2000, paid: 2000 }
    ],
    expenses: [
      { id: "e1", date: new Date().toISOString().split("T")[0], branchId: "salem", category: "Dental Supplies", description: "Composite Kit", amount: 2400, timestamp: Date.now() }
    ],
    inventory: [
      { id: "inv1", name: "Gloves Box", category: "Dental Supplies", stock: 6, threshold: 10, branchId: "salem" },
      { id: "inv2", name: "Impression Tray", category: "Aligners", stock: 25, threshold: 10, branchId: "chennai" }
    ],
    case_submissions: [
      { id: "cs1", type: "LIA Case", patientName: "Aravind Kumar", doctorName: "Dr. Karthik", hospitalName: "VJ Dental Salem", deliveryDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0], status: "Submitted to Lab", branchId: "salem", timestamp: Date.now() }
    ],
    daily_summaries: [
      { id: "ds1", staffName: "Gautham", branchId: "salem", date: new Date().toISOString().split("T")[0], notes: "All morning appointments & aligner checks completed.", timestamp: Date.now() }
    ],
    notes: {
      "vjds-s-2026-11-001": [
        { id: "n1", tooth: "16", chiefComplaint: "Mild sensitivity", medicalHistory: ["None"], medicalHistoryOther: "", extraoralSymmetry: "Facial Symmetry: Normal", extraoralMouth: "Mouth Opening: Adequate", investigations: ["RVG"], investigationDetails: "Normal periapical view", intraoral: "Enamel wear", treatmentPlan: "Desensitizing paste & review", timestamp: Date.now() }
      ]
    },
    attendance_logs: [],
    staff_registry: []
  };

  function loadStore() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      return JSON.parse(JSON.stringify(seedData));
    }
    return JSON.parse(raw);
  }

  function saveStore(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event("dms-local-change"));
  }

  function matchFilters(item, filters) {
    return filters.every(([field, op, val]) => {
      const iv = item[field];
      if (op === "==") return iv === val;
      return true;
    });
  }

  function createQuery(colName, filters = [], orderField = null, orderDir = "asc", limitCount = null) {
    return {
      where(field, op, val) {
        return createQuery(colName, [...filters, [field, op, val]], orderField, orderDir, limitCount);
      },
      orderBy(field, dir = "asc") {
        return createQuery(colName, filters, field, dir, limitCount);
      },
      limit(n) {
        return createQuery(colName, filters, orderField, orderDir, n);
      },
      _exec() {
        const store = loadStore();
        let rows = (store[colName] || []).filter(r => matchFilters(r, filters));
        if (orderField) {
          rows.sort((a, b) => {
            const av = a[orderField] ?? 0;
            const bv = b[orderField] ?? 0;
            return orderDir === "desc" ? (bv > av ? 1 : bv < av ? -1 : 0) : (av > bv ? 1 : av < bv ? -1 : 0);
          });
        }
        if (limitCount) rows = rows.slice(0, limitCount);
        const docs = rows.map(r => ({
          id: r.id,
          exists: true,
          data: () => ({
            ...r,
            timestamp: r.timestamp ? { toMillis: () => r.timestamp, toDate: () => new Date(r.timestamp) } : null,
            rnrTime: r.rnrTime ? { toMillis: () => r.rnrTime } : null
          })
        }));
        return {
          empty: docs.length === 0,
          size: docs.length,
          docs,
          forEach(cb) { docs.forEach(cb); }
        };
      },
      async get() {
        return this._exec();
      },
      onSnapshot(onNext) {
        const run = () => onNext(this._exec());
        run();
        const handler = () => run();
        window.addEventListener("dms-local-change", handler);
        return () => window.removeEventListener("dms-local-change", handler);
      }
    };
  }

  function createDocRef(colName, id, parentId = null) {
    return {
      id,
      async get() {
        const store = loadStore();
        const list = parentId ? ((store.notes && store.notes[parentId]) || []) : (store[colName] || []);
        const found = list.find(x => x.id === id);
        return {
          id,
          exists: Boolean(found),
          data: () => ({ ...(found || {}) })
        };
      },
      async set(val) {
        const store = loadStore();
        if (!store[colName]) store[colName] = [];
        const idx = store[colName].findIndex(x => x.id === id);
        const record = { ...val, id, timestamp: Date.now() };
        if (idx >= 0) store[colName][idx] = record;
        else store[colName].push(record);
        saveStore(store);
      },
      async update(val) {
        const store = loadStore();
        if (!store[colName]) store[colName] = [];
        const idx = store[colName].findIndex(x => x.id === id);
        if (idx >= 0) {
          store[colName][idx] = { ...store[colName][idx], ...val };
          saveStore(store);
        }
      },
      async delete() {
        const store = loadStore();
        if (!store[colName]) return;
        store[colName] = store[colName].filter(x => x.id !== id);
        saveStore(store);
      },
      collection(subCol) {
        if (colName === "patients" && subCol === "notes") {
          return {
            orderBy(field, dir = "asc") {
              const store = loadStore();
              const rows = [...((store.notes && store.notes[id]) || [])].sort((a, b) =>
                dir === "desc" ? (b[field] || 0) - (a[field] || 0) : (a[field] || 0) - (b[field] || 0)
              );
              const snap = {
                empty: rows.length === 0,
                size: rows.length,
                docs: rows.map(r => ({
                  id: r.id,
                  data: () => ({ ...r, timestamp: r.timestamp ? { toDate: () => new Date(r.timestamp) } : null })
                })),
                forEach(cb) {
                  this.docs.forEach(cb);
                }
              };
              return {
                onSnapshot(onNext) {
                  onNext(snap);
                  return () => {};
                }
              };
            },
            async add(val) {
              const store = loadStore();
              if (!store.notes) store.notes = {};
              if (!store.notes[id]) store.notes[id] = [];
              const newDoc = { ...val, id: "note_" + Date.now(), timestamp: Date.now() };
              store.notes[id].push(newDoc);
              saveStore(store);
              return { id: newDoc.id };
            }
          };
        }
        return createQuery(subCol);
      }
    };
  }

  window.firebase = {
    initializeApp() {},
    firestore: Object.assign(
      function () {
        return {
          collection(colName) {
            return {
              ...createQuery(colName),
              doc(id) {
                return createDocRef(colName, id);
              },
              async add(val) {
                const store = loadStore();
                if (!store[colName]) store[colName] = [];
                const id = colName.slice(0, 3) + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
                const record = { ...val, id, timestamp: Date.now() };
                store[colName].push(record);
                saveStore(store);
                return { id };
              }
            };
          }
        };
      },
      {
        FieldValue: {
          serverTimestamp() {
            return Date.now();
          }
        }
      }
    ),
    auth() {
      return {
        onAuthStateChanged(cb) {
          const store = loadStore();
          setTimeout(() => cb(store.sessionUser || null), 0);
          return () => {};
        },
        async signOut() {
          const store = loadStore();
          store.sessionUser = null;
          saveStore(store);
        },
        async sendPasswordResetEmail(email) {
          if (!email) throw new Error("Email required");
        }
      };
    }
  };
})();