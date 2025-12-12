import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({children}) => {
  const[cart, setCart]= useState([])
  
  /* ----------------------------------------------------------- */
  /*            funcion que chekea si existe el producto         */
  /* ----------------------------------------------------------- */
  const exists = (id) => {
    if (id === undefined || id === null) return false
    return cart.some((p) => String(p?.id) === String(id))
  }
  
  /* ----------------------------------------------------------- */
  /*            funcion que agrega productos al carritoo         */
  /* ----------------------------------------------------------- */
  const addItem = (item) => {
    if (!item) return
    const id = item.id ?? item._id
    const quantity = Number(item.quantity) || 1
    const normalized = { ...item, id, quantity }

    if (exists(id)) {
      const updatedCart = cart.map((prod) => {
        if (String(prod.id) === String(id)) {
          const prodQty = Number(prod.quantity) || 0
          return { ...prod, quantity: prodQty + quantity }
        }
        return prod
      })
      setCart(updatedCart)
      alert('Agregando al carrito')
    } else {
      // ensure product has minimal fields
      const safeProduct = {
        id: normalized.id,
        name: normalized.name ?? normalized.title ?? 'Producto',
        price: Number(normalized.price) || 0,
        description: normalized.description ?? normalized.info ?? '',
        image: normalized.image ?? normalized.imageUrl ?? normalized.img ?? '',
        quantity: normalized.quantity
      }
      setCart([...cart, safeProduct])
      alert(`${safeProduct.name} Agregando al carrito`)
    }
  }
  
  /* ----------------------------------------------------------- */
  /*                 Eliminar producto con filter                */
  /* ----------------------------------------------------------- */
  const deleteItem = (id) => {
    if (id === undefined || id === null) return
    const filtered = cart.filter((p)=> String(p?.id) !== String(id))
    setCart(filtered)
    alert("Producto eliminado")
  }

  /* ----------------------------------------------------------- */
  /*                       Vaciar carrito                        */
  /* ----------------------------------------------------------- */
  const clearCart = () => setCart([]) 

  /* ----------------------------------------------------------- */
  /*        Calcular total de items en el carrito                */
  /* ----------------------------------------------------------- */
  const getTotalItems = ()=> {
    const totalItems = cart.reduce((acc, p) => acc + (Number(p.quantity) || 0),0)
    return totalItems
  }

  /* ----------------------------------------------------------- */
  /*                       Calcular precio total                 */
  /* ----------------------------------------------------------- */
  const total = ()=> {
    const total = cart.reduce((acc, p) => acc + (Number(p.price) || 0) * (Number(p.quantity) || 0),0)
    return Math.round(total *100) / 100
  }
  
  /* ----------------------------------------------------------- */
  /*                       funcion finaliza compra               */
  /* ----------------------------------------------------------- */
  const checkout = () => {
    const ok = confirm("¿Seguro que quiere finalizar la compra?")
    if (ok){
      alert("¡Compra realizada con éxito!")
      clearCart()
    }    
  }
  const values = {
    cart, 
    addItem, 
    clearCart, 
    getTotalItems, 
    deleteItem,
    total,
    checkout
  }
  return (
    <CartContext.Provider value={values}>
      {children}
    </CartContext.Provider>
  )
}

