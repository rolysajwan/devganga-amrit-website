// PASTE YOUR THREE MARKETPLACE LINKS HERE (full https:// addresses)
export const marketplaceLinks = {
  amazon: 'AMAZON_LINK_HERE',
  flipkart: 'FLIPKART_LINK_HERE',
  meesho: 'MEESHO_LINK_HERE',
}
export type MarketplaceKey = keyof typeof marketplaceLinks
export const isLive = (key: MarketplaceKey) => marketplaceLinks[key].startsWith('https://')

// Opens a marketplace in a new tab. Returns false while the link is still a placeholder.
function openStore(key: MarketplaceKey) {
  if (!isLive(key)) return false
  window.open(marketplaceLinks[key], '_blank', 'noopener,noreferrer')
  return true
}
export const shop_amazon_click = () => openStore('amazon')
export const shop_flipkart_click = () => openStore('flipkart')
export const shop_meesho_click = () => openStore('meesho')
export const shopHandlers = { amazon: shop_amazon_click, flipkart: shop_flipkart_click, meesho: shop_meesho_click }
