
import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const BASEURL = import.meta.env.MODE === "development" ? "http://localhost:3000" : "";

export const useProductStore = create((set, get) => ({

    //products state
    products: [],
    loading: false,
    error: null,
    currentProduct: null,

    //form state 
    addFormData: {
        name: "",
        price: "",
        image: "",
    },
    editFormData: {
        name: "",
        price: "",
        image: "",
    },

    //add modal state
    isAddModalOpen: false,
    setIsAddModalOpen: (isOpen) => set({ isAddModalOpen: isOpen }),

    //edit modal state
    isEditModalOpen: false,
    setIsEditModalOpen: (isOpen) => set({ isEditModalOpen: isOpen }),



    setAddFormData: (formData) => set({ addFormData: formData }),
    setEditFormData: (formData) => set({ editFormData: formData }),

    resetAddForm: () => set({ addFormData: { name: "", price: "", image: "" } }),
    resetEditForm: () => set({ editFormData: { name: "", price: "", image: "" } }),

    addProduct: async (e) => {
        e.preventDefault();
        set({ loading: true })
        try {
            const { addFormData } = get()
            await axios.post(`${BASEURL}/api/products`, addFormData)
            await get().fetchProducts();
            get().resetAddForm();
            get().setIsAddModalOpen(false);
            toast.success("Product added successfully")
        } catch (error) {
            console.log("error in addProduct function", error)
            toast.error("Error in adding Product")
        } finally {
            set({ loading: false })
        }
    },


    fetchProducts: async () => {
        set({ loading: true });
        try {
            const res = await axios.get(`${BASEURL}/api/products`)
            set({ products: res.data.data, error: null })
        } catch (error) {
            if (error.status == 429) set({ error: " Too many requests try again in a minute", products: [] })
            else set({ error: "Error getting products" })
        } finally {
            set({ loading: false })
        }
    },

    deleteProduct: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`${BASEURL}/api/products/${id}`)
            set(prev => ({ products: prev.products.filter(product => product.id !== id) }))
            toast.success("Product deleted succesfully")
        } catch (error) {
            console.log("error in deleteProduct function", error)
            toast.error("Error in deleting Product")
        } finally {
            set({ loading: false })
        }
    },

    fetchProduct: async (id) => {
        set({ loading: true });
        try {
            const res = await axios.get(`${BASEURL}/api/products/${id}`)
            set({
                currentProduct: res.data.data,
                editFormData: res.data.data, // ← Use editFormData instead
                error: null,
            })
        } catch (error) {
            if (error.status == 429) set({ error: " Too many requests try again in a minute", products: [] })
            else set({ error: "Error getting product", currentProduct: null })
            console.log("Error in fetchProduct Function", error)
        } finally {
            set({ loading: false })
        }
    },

    updateProduct: async (id) => {
        set({ loading: true })
        try {
            const { editFormData } = get()
            const res = await axios.put(`${BASEURL}/api/products/${id}`, editFormData)
            set({ currentProduct: res.data.data })
            get().setIsEditModalOpen(false);
            get().resetEditForm();
            await get().fetchProducts(); // Refresh the list
            toast.success("Product updated successfully")
        } catch (error) {
            toast.error("Error in updating product")
            console.log("Error in updateProduct function:", error)
        } finally {
            set({ loading: false })
        }
    }
}))