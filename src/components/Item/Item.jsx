import "./Item.css"

export const Item = ({name, title, price, description, imageUrl, image, children}) => {
  const fallback = "/images/placeholder.jpg"

  const displayName = name ?? title ?? 'Producto'

  // normalize image prop: accepts `imageUrl` or `image` or `img`
  let src = imageUrl ?? image ?? ''
  if (!src) src = fallback

  // normalize price safely
  const priceNum = typeof price === 'number' ? price : (Number(price) || 0)

  const handleImgError = (e) => {
    try {
      if (!e || !e.target) return
      // avoid infinite loop if placeholder is missing
      if (e.target.src && e.target.src.includes('placeholder.jpg')) return
      e.target.src = fallback
    } catch (err) {
      // silent
    }
  }

  return (
    <article className="product-item">
      <img src={src} alt={description ?? displayName} onError={handleImgError} />
      <h2>{displayName}</h2>
      <p>Precio: ${Number.isFinite(priceNum) ? priceNum.toLocaleString('es-AR') : '0'}</p>
      <p>Descripcion: {description ?? 'Sin descripción'}</p>
      {children}
    </article>
  )
}
