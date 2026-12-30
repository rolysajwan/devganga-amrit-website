// Reads the settings from public/shop-config.js. Edit that file, not this one.
export type MarketplaceKey = 'amazon' | 'flipkart' | 'meesho'
type ShopConfig = Partial<Record<MarketplaceKey, string>> & { MARKETPLACE_LIVE?: boolean }

const config = (): ShopConfig => (window as unknown as { DGA_SHOP?: ShopConfig }).DGA_SHOP ?? {}
export const isLive = (key: MarketplaceKey) => config().MARKETPLACE_LIVE === true && !!config()[key]?.startsWith('https://')

// Opens a marketplace in a new tab. Returns false while it is not available.
function openStore(key: MarketplaceKey) {
  if (!isLive(key)) return false
  window.open(config()[key], '_blank', 'noopener,noreferrer')
  return true
}
export const shop_amazon_click = () => openStore('amazon')
export const shop_flipkart_click = () => openStore('flipkart')
export const shop_meesho_click = () => openStore('meesho')
export const shopHandlers = { amazon: shop_amazon_click, flipkart: shop_flipkart_click, meesho: shop_meesho_click }
