import { Item } from "../Item/Item"
import { Count } from "../Count/Count"
import { useCartContext } from "../../context/CartContext/useCartContext"
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './ItemDetail.css'

export const ItemDetail = ({detail = {}}) => {
  const { addItem } = useCartContext()
  const { id } = useParams()
  const [item, setItem] = useState(Object.keys(detail).length ? detail : null)

  useEffect(() => {
    // If parent passed detail, use it
    if (detail && Object.keys(detail).length) {
      setItem(detail)
      return
    }

    // otherwise fetch by id from the same API used in the project
    if (!id) return

    const base = 'https://693a4776c8d59937aa0a5534.mockapi.io/pro/products'
    fetch(`${base}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Error fetching product')
        return res.json()
      })
      .then((data) => {
        setItem(data)
      })
      .catch((err) => {
        console.error(err)
      })
  }, [id, detail])

  if (!item) return <p>Cargando...</p>

  const handleAdd = (quantity) => {
    const qty = Number(quantity) || 1
    addItem({
      id: id,
      name: item.name,
      price: item.price,
      description: item.description,
      imageUrl: item.imageUrl,
      quantity: qty,
    })
  }

  return (
    <div className="container-detail">
      <h2>Detalle del producto:</h2>
      <Item {...item}>
        {item.info && <p>{item.info}</p>}
        <p>Envios sin cargo dentro de CABA</p>
        <Count btnText={"Agregar al carrito"} onConfirm={handleAdd}/>
      </Item>
    </div>
  )
}

