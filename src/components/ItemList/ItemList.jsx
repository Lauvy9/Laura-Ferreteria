import { Link } from "react-router-dom"
import { Item } from "../Item/Item"
import './ItemList.css'

export const ItemList = ({lista = []}) => {
  if (!Array.isArray(lista) || lista.length === 0) {
    return (
      <div className="galeria">
        <p>No hay productos</p>
      </div>
    )
  }

  return (
    <div className="galeria">
      {lista.map((prod) => {
        // Use only prod.id as route and key (do not use index or other fallbacks)
        const id = prod?.id
        const key = id ? String(id) : `no-id-${Math.random().toString(36).slice(2,9)}`

        if (!id) {
          // render item without link if no valid id
          return (
            <div key={key}>
              <Item {...prod} />
            </div>
          )
        }

        return (
          <Link to={`/detail/${id}`} key={key}>
            <Item {...prod} />
          </Link>
        )
      })}
    </div>
  )
}
