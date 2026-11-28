
import ProductsRepository from "../repositories/products.repository.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductsService {

    // Obtener todos los productos
    async getAll(filters = {}) {
        return await ProductsRepository.getAll(filters);
    }

    // Obtener un producto por ID
    async getById(id) {
        const product = await ProductsRepository.getById(id);

        if (!product) {
            throw new Error("Product not found.");
        }

        return product;
    }

    // Crear un producto
    async create(productData) {
        if (productData.price < 0) {
            throw new Error("Product price cannot be negative.");
        }

        if (!Number.isInteger(productData.stock) || productData.stock < 0) {
            throw new Error("Product stock must be a non-negative integer.");
        }

        const productToCreate = {
            ...productData,
            status: productData.stock > 0
                ? PRODUCT_STATUS.AVAILABLE
                : PRODUCT_STATUS.OUT_OF_STOCK
        };

        return await ProductsRepository.create(productToCreate);
    }

    // Actualizar un producto
    async update(id, productData) {
        if (productData.price !== undefined && productData.price < 0) {
            throw new Error("Product price cannot be negative.");
        }

        if (
            productData.stock !== undefined &&
            (!Number.isInteger(productData.stock) || productData.stock < 0)
        ) {
            throw new Error("Product stock must be a non-negative integer.");
        }

        const productToUpdate = { ...productData };

        if (productData.stock !== undefined) {
            productToUpdate.status = productData.stock > 0
                ? PRODUCT_STATUS.AVAILABLE
                : PRODUCT_STATUS.OUT_OF_STOCK;
        }

        const updatedProduct = await ProductsRepository.update(
            id,
            productToUpdate
        );

        if (!updatedProduct) {
            throw new Error("Product not found.");
        }

        return updatedProduct;
    }

    // Eliminar un producto
    async delete(id) {
        const deletedProduct = await ProductsRepository.delete(id);

        if (!deletedProduct) {
            throw new Error("Product not found.");
        }

        return deletedProduct;
    }
}

export default new ProductsService();
