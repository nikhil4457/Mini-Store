export const env = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV ?? "development",
  isProd: process.env.NODE_ENV === "production",
  // NODE_ENV: "production",
  // isProd: true,
  MAX_QTY_PER_ITEM: 10,
  FREE_SHIPPING_THRESHOLD: 999, // orders at or above this ship free
  SHIPPING_FEE: 99,
};
