import { ADD_PRODUCT, ADD_QUANTITY, REMOVE_QUANTITY } from './ActionType'

// Action creators
export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product
})

export const addQuantity = (productId) => ({
  type: ADD_QUANTITY,
  payload: { productId }
})

export const removeQuantity = (productId) => ({
  type: REMOVE_QUANTITY,
  payload: { productId }
})
