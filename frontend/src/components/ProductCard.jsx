import { useNavigate } from 'react-router-dom'
import { Pencil, Trash2, Eye } from 'lucide-react'
import { useState } from 'react'
import { useProductStore } from '../store/useProductStore'
import Modal from './Modal'

function ProductCard({ product }) {
    const { deleteProduct, setIsEditModalOpen, fetchProduct } = useProductStore()
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const navigate = useNavigate()

    const handleEdit = async () => {
        await fetchProduct(product.id)
        setIsEditModalOpen(true)
    }

    const handleView = () => {
        navigate(`/products/${product.id}`)
    }

    const handleDeleteClick = () => {
        setIsDeleteModalOpen(true)
    }

    const handleDeleteConfirm = async () => {
        await deleteProduct(product.id)
        setIsDeleteModalOpen(false)
    }

    return (
        <>
            <div className='rounded-lg border border-gray-300 overflow-hidden'>
                {/* Product Image with Hover Eye Icon */}
                <figure
                    className='relative h-64 w-full bg-neutral-100 rounded-b-lg'
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className='w-full h-full object-cover'
                    />

                    {/* Eye Icon - appears on hover */}
                    {isHovered && (
                        <button
                            onClick={handleView}
                            className='absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition-all duration-200 hover:scale-110'
                        >
                            <Eye className='w-5 h-5 text-neutral-900' />
                        </button>
                    )}
                </figure>

                {/* Product Info */}
                <div className='p-4 bg-gray-200'>
                    <h2 className='text-lg font-semibold text-neutral-900 mb-2'>
                        {product.name}
                    </h2>
                    <p className='text-2xl font-bold text-neutral-600'>
                        ksh {product.price}
                    </p>
                </div>

                {/* Card Actions */}
                <div className='p-4 pt-0 flex gap-2 bg-gray-200'>
                    <button
                        onClick={handleEdit}
                        className='flex items-center gap-1 justify-center font-semibold border border-neutral-400 hover:bg-neutral-500/70 rounded-lg flex-1 text-sm py-2'
                    >
                        <Pencil className='w-4 h-4' />
                        Edit
                    </button>
                    <button
                        onClick={handleDeleteClick}
                        className='flex items-center justify-center gap-1 text-red-700 font-semibold border border-neutral-400 hover:bg-red-700/90 hover:text-amber-50 rounded-lg flex-1 text-base py-2'
                    >
                        <Trash2 className='w-4 h-4' />
                        Delete
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Product"
            >
                <div className='space-y-4'>
                    <p className='text-neutral-700'>
                        Are you sure you want to delete <strong className='capitalize'>{product.name}</strong>?
                    </p>
                    <p className='text-sm text-neutral-500'>
                        This action cannot be undone.
                    </p>

                    <div className='flex gap-3 justify-end mt-6'>
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className='flex-1 px-6 py-2.5 border border-neutral-300 hover:bg-neutral-200 rounded-lg font-medium transition-colors'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDeleteConfirm}
                            className='flex justify-center flex-1 px-6 py-2.5 bg-red-600 text-white hover:bg-red-700 rounded-lg font-medium transition-colors gap-2'
                        >
                            <Trash2 />
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    )

}

export default ProductCard
