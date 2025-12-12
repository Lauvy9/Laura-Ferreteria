// Script para poblar la MockAPI con productos de ferretería
// Ejecutar con Node 18+ (tiene fetch global):
//    node scripts/seed_products.js

const BASE_URL = 'https://693a4776c8d59937aa0a5534.mockapi.io/pro/products'

const products = [
  {
    name: 'Martillo Ball Peen 16oz',
    price: 4500,
    category: 'martillos',
    description: 'Martillo de una cara plana y otra redondeada, mango antideslizante.',
    info: 'Ideal para forja y trabajos generales. Peso 16 oz.',
    imageUrl: 'https://images.unsplash.com/photo-1581091870620-54e9e45db89d?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Tornillos Pack 100',
    price: 1200,
    category: 'tornillos',
    description: 'Pack de 100 tornillos de acero inoxidable variados.',
    info: 'Incluye distintos tamaños para múltiples usos.',
    imageUrl: 'https://images.unsplash.com/photo-1523381212755-9f4a0b5f3f70?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Destornillador 6 en 1',
    price: 2800,
    category: 'destornilladores',
    description: 'Destornillador con puntas intercambiables.',
    info: 'Mango ergonómico y puntas magnéticas.',
    imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Juego de Llaves Fijas 8-19mm',
    price: 5200,
    category: 'llaves',
    description: 'Juego de llaves fijas cromadas.',
    info: 'Acabado anticorrosión, práctico estuche.',
    imageUrl: 'https://images.unsplash.com/photo-1616628184860-2f1d6c6d6a5c?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Cinta Métrica 5m',
    price: 900,
    category: 'cintas métricas',
    description: 'Cinta métrica 5 metros con freno automático.',
    info: 'Funda plástica resistente y gancho metálico.',
    imageUrl: 'https://images.unsplash.com/photo-1581092334198-3b5b2f74f2a9?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Taladro Percutor 650W',
    price: 18500,
    category: 'taladros',
    description: 'Taladro percutor con velocidades variables.',
    info: 'Incluye set de brocas y maletín.',
    imageUrl: 'https://images.unsplash.com/photo-1581091012184-7b8d1a9f0c1a?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Sierra Circular 1400W',
    price: 32000,
    category: 'sierras',
    description: 'Sierra circular con disco de 185mm.',
    info: 'Base ajustable y protección anti-rebote.',
    imageUrl: 'https://images.unsplash.com/photo-1602524814415-e2b3c2f1a8b0?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Pintura Látex Blanco 4L',
    price: 7600,
    category: 'pinturas',
    description: 'Pintura interior látex blanco mate 4 litros.',
    info: 'Secado rápido y buena cobertura.',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-1b7a9b18a4f2?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Clavos 2" Pack 200',
    price: 700,
    category: 'clavos',
    description: 'Pack de 200 clavos galvanizados.',
    info: 'Resistentes a la corrosión.',
    imageUrl: 'https://images.unsplash.com/photo-1581090700227-1b0d3b9f8bdf?auto=format&fit=crop&w=600&q=60'
  },
  {
    name: 'Brocas HSS Pack 10',
    price: 2100,
    category: 'brocas',
    description: 'Set de 10 brocas HSS para metal y madera.',
    info: 'Incluye tamaños comunes del 1 al 10 mm.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160617-4c0a6b2a9a5b?auto=format&fit=crop&w=600&q=60'
  }
]

async function seed(){
  for(const p of products){
    try{
      const res = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      })
      if(!res.ok){
        console.error('Error creando producto', p.name, await res.text())
      } else {
        const d = await res.json()
        console.log('Creado:', d.name, 'id:', d.id)
      }
    }catch(err){
      console.error('Fetch error', err)
    }
  }
}

seed()
  .then(()=> console.log('Seed complete'))
  .catch(err=> console.error('Seed failed', err))
