export const getLS = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const setLS = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  if (key === "cart") { window.dispatchEvent(new Event("cartUpdated")); } if (key === "wishlist") { window.dispatchEvent(new Event("wishlistUpdated")); }
};

export const addUnique = (key, item, idField = "id") => {
  const list = getLS(key);
  const exists = list.some(i => i[idField] === item[idField]);
  if (!exists) {
    list.push(item);
    setLS(key, list);
  }
  return list;
};

export const removeById = (key, id, idField = "id") => {
  const list = getLS(key);
  const next = list.filter(i => i[idField] !== id);
  setLS(key, next);
  return next;
};

export const updateQty = (key, id, qty) => {
  const list = getLS(key);
  const next = list.map(i => (i.id === id ? { ...i, qty } : i));
  setLS(key, next);
  return next;
};
