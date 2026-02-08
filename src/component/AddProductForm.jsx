import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { addProduct } from '../redux/products/Action'

const AddProductForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      category: '',
      imageUrl: '',
      price: '',
      quantity: 1,
    },
  })
  const dispatch = useDispatch()

  const onSubmit = (data) => {
    dispatch(addProduct(data))
    reset()
  }

  const imageUrl = watch('imageUrl')
  const isValidImage = imageUrl && /^https?:\/\//i.test(imageUrl)

  return (
    <div className="card bg-base-100 shadow-xl sticky top-20">
      <div className="card-body">
        <h2 className="card-title text-center justify-center mb-4">
          Add New Product
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Product Name</span>
            </label>
            <input
              type="text"
              placeholder="Enter product name"
              className="input input-bordered w-full"
              {...register('title', { required: true })}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Category</span>
            </label>
            <select
              className="select select-bordered w-full"
              {...register('category', { required: true })}
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Stationery">Stationery</option>
              <option value="Furniture">Furniture</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Image URL</span>
            </label>
            <input
              type="text"
              placeholder="Enter image URL"
              className="input input-bordered w-full"
              {...register('imageUrl', { required: true })}
            />
            {imageUrl && (
              <div className="mt-2">
                {isValidImage ? (
                  <img
                    src={imageUrl}
                    alt="preview"
                    className="w-48 h-28 object-cover rounded"
                  />
                ) : (
                  <p className="text-sm text-red-500">
                    Invalid image URL (must start with http/https)
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Price</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered w-full"
                {...register('price', { required: true, min: 0, valueAsNumber: true })}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Quantity</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered w-full"
                {...register('quantity', { required: true, min: 1, valueAsNumber: true })}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Add Product
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddProductForm
