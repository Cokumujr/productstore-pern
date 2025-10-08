import { useEffect } from 'react'
import { useProductStore } from '../store/useProductStore'
import ProductCard from '../components/ProductCard'
import { PackageIcon, RefreshCcw, ShoppingBagIcon } from 'lucide-react'
import Modal from '../components/Modal'
import AddProductForm from '../components/AddProductForm'
import EditProductForm from '../components/EditProductForm'



function HomePage() {
    const {
        products,
        loading,
        error,
        fetchProducts,
        isAddModalOpen,
        setIsAddModalOpen,
        isEditModalOpen,
        setIsEditModalOpen,
        currentProduct
    } = useProductStore()

    useEffect(() => {
        fetchProducts()
    }, [fetchProducts])


    return (
        <>
            <main className='max-w-6xl mx-auto items-center px-4 py-8'>

                <div className=' flex items-center gap-2  justify-between mb-4'>
                    <button className="flex items-center gap-1 bg-neutral-900 text-white px-2 py-2 rounded-lg hover:bg-neutral-900/70">
                        <ShoppingBagIcon />
                        <span>{products.length}</span>
                    </button>
                    <button onClick={fetchProducts} className='p-4 hover:bg-neutral-400/50 hover:rounded-full'>
                        <RefreshCcw className='size-5' />
                    </button>
                </div>

                {error && (
                    <div className='mb-8 p-4 bg-red-500 border border-red-200 rounded-lg'>
                        {error}
                    </div>
                )}

                {products.length === 0 && !loading && (
                    <div className='flex flex-col justify-center items-center h-96 space-y-4'>
                        <div>
                            <PackageIcon className='size -12 ' />
                        </div>
                        <div className='text-center space-y-2'>
                            <h3 className='text-2xl font-semibold'> No Products Found</h3>
                            <p className='text-gray-400 max-w-sm'>
                                Get started adding your first product to the Inventory
                            </p>

                        </div>

                    </div>
                )}

                {loading ? (
                    <div className='flex justify-center items-center h-64'>
                        <p className='text-neutral-500'>Loading products...</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </main>

            {/* Add Product Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Product"
            >
                <AddProductForm />
            </Modal>

            {/* Edit Product Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Product"
            >
                {currentProduct && <EditProductForm product={currentProduct} />}
            </Modal>


        </>
    )
}

export default HomePage
