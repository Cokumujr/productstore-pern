import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { useProductStore } from '../store/useProductStore'
import Modal from '../components/Modal'
import EditProductForm from '../components/EditProductForm'

function ProductPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const {
        currentProduct,
        loading,
        fetchProduct,
        deleteProduct,
        setIsEditModalOpen,
        isEditModalOpen
    } = useProductStore()

    useEffect(() => {
        fetchProduct(id)
    }, [id, fetchProduct])

    const handleEdit = () => {
        setIsEditModalOpen(true)
    }

    const handleDeleteClick = () => {
        setIsDeleteModalOpen(true)
    }

    const handleDeleteConfirm = async () => {
        await deleteProduct(id)
        setIsDeleteModalOpen(false)
        navigate('/') // Go back to home after delete
    }

    if (loading) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <p className='text-neutral-500'>Loading product...</p>
            </div>
        )
    }

    if (!currentProduct) {
        return (
            <div className='flex flex-col justify-center items-center h-screen space-y-4'>
                <h2 className='text-2xl font-semibold'>Product not found</h2>
                <button
                    onClick={() => navigate('/')}
                    className='px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800'
                >
                    Back to Home
                </button>
            </div>
        )
    }

    return (
        <>
            <div className='max-w-6xl mx-auto px-4 py-8'>
                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className='flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-6'
                >
                    <ArrowLeft className='size-5' />
                    Back to Products
                </button>

                {/* Product Details */}
                <div className='bg-white rounded-lg border border-gray-300 overflow-hidden'>
                    <div className='flex flex-col md:flex-row gap-8 p-8'>
                        {/* Left - Image */}
                        <div className='md:w-1/2'>
                            <img
                                src={currentProduct.image}
                                alt={currentProduct.name}
                                className='w-full h-96 object-cover rounded-lg'
                            />
                        </div>

                        {/* Right - Details and Actions */}
                        <div className='md:w-1/2 flex flex-col justify-between'>
                            <div className='space-y-6'>
                                <div>
                                    <h3 className='text-sm font-medium text-gray-500 mb-2'>
                                        Product Name
                                    </h3>
                                    <h1 className='text-3xl font-bold text-neutral-900'>
                                        {currentProduct.name}
                                    </h1>
                                </div>

                                <div>
                                    <h3 className='text-sm font-medium text-gray-500 mb-2'>
                                        Price
                                    </h3>
                                    <p className='text-4xl font-bold text-gray-600'>
                                        ksh {currentProduct.price}
                                    </p>
                                </div>

                                <div>
                                    <h3 className='text-sm font-medium text-gray-500 mb-2'>
                                        Product ID
                                    </h3>
                                    <p className='text-neutral-600 font-mono text-sm'>
                                        {currentProduct.id}
                                    </p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className='flex flex-col gap-3 mt-8'>
                                <button
                                    onClick={handleEdit}
                                    className='flex items-center justify-center gap-2 px-4 py-3 text-white bg-neutral-900 border border-neutral-400 hover:bg-neutral-900/90 rounded-lg font-semibold text-lg'
                                >
                                    <Pencil className='size-5' />
                                    Edit Product
                                </button>
                                <button
                                    onClick={handleDeleteClick}
                                    className='flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:bg-red-700 hover:text-white rounded-lg font-semibold text-lg'
                                >
                                    <Trash2 className='size-5' />
                                    Delete Product
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal - still available on this page */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Product"
            >
                {currentProduct && <EditProductForm product={currentProduct} />}
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Product"
            >
                <div className='space-y-2'>
                    <div className='flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg'>
                        <AlertTriangle className='w-6 h-6 text-red-600 flex-shrink-0 mt-0.5' />
                        <div>
                            <h4 className='font-semibold text-red-900 mb-1'>
                                Are you sure you want to delete this product?
                            </h4>
                            <p className='text-sm text-neutral-700'>
                                This action cannot be undone. This will permanently delete "{currentProduct.name}".
                            </p>
                        </div>
                    </div>

                    <div className='flex gap-3 justify-end mt-6'>
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className='flex-1 px-6 py-2.5 border border-neutral-300 hover:bg-neutral-200 rounded-lg font-medium transition-colors'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDeleteConfirm}
                            className='flex-1 px-6 py-2.5 bg-red-600 text-white hover:bg-red-700 rounded-lg font-medium transition-colors flex items-center gap-2'
                        >
                            <Trash2 className='size-4' />
                            Delete Product
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    )
}

export default ProductPage