// Marketplace destinations and launch switch are configured only in public/shop-config.js.
export type MarketplaceKey = 'amazon' | 'flipkart' | 'meesho'
type ShopConfig = Partial<Record<MarketplaceKey, string>> & { MARKETPLACE_LIVE?: boolean }

const config = (): ShopConfig => (window as unknown as { DGA_SHOP?: ShopConfig }).DGA_SHOP ?? {}
export const isLive = (key: MarketplaceKey) =>
  config().MARKETPLACE_LIVE === true && /^https:\/\//.test(config()[key] ?? '')
export const getMarketplaceUrl = (key: MarketplaceKey) => isLive(key) ? config()[key] as string : ''
export const shopHandlers = {
  amazon: () => isLive('amazon') ? (window.open(getMarketplaceUrl('amazon'), '_blank', 'noopener,noreferrer'), true) : false,
  flipkart: () => isLive('flipkart') ? (window.open(getMarketplaceUrl('flipkart'), '_blank', 'noopener,noreferrer'), true) : false,
  meesho: () => isLive('meesho') ? (window.open(getMarketplaceUrl('meesho'), '_blank', 'noopener,noreferrer'), true) : false,
}
