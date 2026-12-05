const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatPrice = (cents) => brl.format(cents / 100);

export const DELIVERY_FEE = 1050;
export const FREE_DELIVERY_FROM = 15000;
export const MIN_ORDER = 1100;
