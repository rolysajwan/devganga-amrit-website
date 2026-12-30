import { useEffect, useRef, useState } from 'react'
import { MarketplaceKey, shopHandlers } from './marketplaceLinks'

const stores: [MarketplaceKey, string][] = [['amazon', 'Amazon'], ['flipkart', 'Flipkart'], ['meesho', 'Meesho']]

export default function ShopDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [note, setNote] = useState('')

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) { setNote(''); dialog.showModal() }
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="shop-dialog" aria-labelledby="shop-title" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="shop-box">
        <button type="button" className="shop-close" aria-label="Close" onClick={onClose}>×</button>
        <h2 id="shop-title">Buy DevGanga Amrit</h2>
        {stores.map(([key, name]) => (
          <button type="button" key={key} className="shop-option" data-track={`shop_${key}_click`}
            onClick={() => setNote(shopHandlers[key]() ? '' : `The ${name} link has not been added yet.`)}>
            Buy on {name} <span aria-hidden="true">↗</span>
          </button>
        ))}
        {note && <p role="status">{note}</p>}
      </div>
    </dialog>
  )
}
