export const money = (value) => `$${Number(value).toFixed(2)}`;

export const getDiscountedPrice = (price, discount) =>
  Number(price) * (1 - Number(discount) / 100);

export const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const writeStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};