const BASE_URL = "https://693a4776c8d59937aa0a5534.mockapi.io/pro/products";

const ensureId = (p) => {
  if (p?.id) return p.id
  if (p?._id) return p._id
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random()}`
}

const normalizeProduct = (p) => {
  const id = ensureId(p)
  const name = p?.name ?? p?.title ?? 'Producto'
  const description = p?.description ?? p?.info ?? ''
  const price = Number(p?.price) || 0
  const image = p?.imageUrl ?? p?.image ?? p?.img ?? ''

  return { ...p, id, name, description, price, image }
}

export const createProduct = async (product) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(product),
  });
  if(!res.ok){
    throw new Error("No se pudo crear el producto")
  }
  const result = await res.json();
  return result;
};

export const getProducts = async (category) => {
  let url = BASE_URL
  if(category){
    url = `${BASE_URL}?category=${category}`
  }

  const res = await fetch(url)
  if (!res.ok){
    throw new Error("Error al listar productos")
  }

  const results = await res.json()
  if (Array.isArray(results)) {
    return results.map(normalizeProduct)
  }
  // if API returned single object unexpectedly
  return [normalizeProduct(results)]
}

// Traer uno por id
export const getProductsById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`)
  if(!res.ok){
    throw new Error("Error al obtener el producto")
  }
  const result = await res.json()
  return normalizeProduct(result)
}