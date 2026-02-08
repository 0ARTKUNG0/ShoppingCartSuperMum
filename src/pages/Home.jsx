import { useSelector } from 'react-redux'
import ProductCard from '../component/ProductCard'
import AddProductForm from '../component/AddProductForm'

const Home = () => {
  const products = useSelector((state) => state.products)

  return (
    <div className="min-h-screen bg-base-300 p-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <AddProductForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
