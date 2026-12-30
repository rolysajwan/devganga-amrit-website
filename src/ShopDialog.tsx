import { useEffect, useRef } from 'react'
import { isLive, MarketplaceKey, shopHandlers } from './marketplaceLinks'
import { useI18n } from './i18n/I18nProvider'

const stores: [MarketplaceKey, string][] = [['amazon', 'Amazon'], ['flipkart', 'Flipkart'], ['meesho', 'Meesho']]

export default function ShopDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useI18n()
  const live = stores.filter(([key]) => isLive(key))

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="shop-dialog" aria-labelledby="shop-title" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="shop-box">
        <button type="button" className="shop-close" aria-label={t('shop.close')} onClick={onClose}>×</button>
        <h2 id="shop-title">{t(live.length ? 'shop.buyTitle' : 'shop.soonTitle')}</h2>
        {!live.length && <p>{t('shop.soonMessage')}</p>}
        {live.map(([key, name]) => (
          <button type="button" key={key} className="shop-option" data-track={`shop_${key}_click`} onClick={() => shopHandlers[key]()}>
            {t('market.buy', { name })} <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
    </dialog>
  )
}
