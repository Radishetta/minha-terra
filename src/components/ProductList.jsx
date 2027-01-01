import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ProductList() {
  const [products, setProducts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, product_variants(id, size, color, stock)')
        .order('name')
      if (error) setError(error.message)
      else setProducts(data)
    }
    load()
  }, [])

  if (error) return <p role="alert">{error}</p>
  if (!products) return <p>Cargando…</p>
  if (products.length === 0) return <p>No hay productos</p>

  return (
    <ul className="flex flex-col gap-4">
      {products.map((product) => (
        <li key={product.id}>
          <h2 className="font-bold">
            {product.name}: {Number(product.price).toFixed(2)} €
          </h2>
          <ul>
            {product.product_variants.map((variant) => (
              <li key={variant.id}>
                {variant.size} / {variant.color}: {variant.stock}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
