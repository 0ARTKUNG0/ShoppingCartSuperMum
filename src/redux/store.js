import { configureStore } from '@reduxjs/toolkit'
import pagesReducer from './pages/PagesReducer'
import productsReducer from './products/ProductReducer'
import cartReducer from './carts/cartReducer'

const store = configureStore({
  reducer: {
    pages: pagesReducer,
    products: productsReducer,
    carts: cartReducer,
  },
  devTools: true,
})

export default store
