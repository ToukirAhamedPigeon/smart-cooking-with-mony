export const setCookie = (name: string, value: any, days: number = 7) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${JSON.stringify(value)};expires=${expires.toUTCString()};path=/`;
};

export const getCookie = (name: string) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    try {
      return JSON.parse(parts.pop()?.split(';').shift() || '');
    } catch {
      return null;
    }
  }
  return null;
};

export const deleteCookie = (name: string) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const saveCartToCookies = (cartItems: any[]) => {
  setCookie('shopping_cart', cartItems, 7);
};

export const getCartFromCookies = () => {
  return getCookie('shopping_cart') || [];
};