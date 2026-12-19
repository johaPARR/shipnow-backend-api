import ProductsRepository from "../repositories/products.repository.js";
import { PRODUCT_STATUS } from "../constants/index.js";
import {
    InvalidFilterValueError,
    ProductNotFoundError,
    ProductPriceNegativeError,
    ProductStockInvalidError
} from "../utils/domain-errors.js";

// Convierte un query param (siempre llega como string) en número
const parseNumberFilter = (value) => {
    const number = Number(value);

    if (value === "" || Number.isNaN(number)) {
        throw new InvalidFilterValueError();
    }

    return number;
};

// Convierte los query params de req.query en filtros con el tipo correcto
const normalizeFilters = (filters = {}) => {
    const normalizedFilters = {};

    if (filters.status) {
        normalizedFilters.status = filters.status;
    }

    if (filters.minPrice !== undefined) {
        normalizedFilters.minPrice = parseNumberFilter(filters.minPrice);
    }

    if (filters.maxPrice !== undefined) {
        normalizedFilters.maxPrice = parseNumberFilter(filters.maxPrice);
    }

    // ?inStock=true llega como el string "true", no como booleano
    normalizedFilters.inStock =
        filters.inStock === true || filters.inStock === "true";

    return normalizedFilters;
};

class ProductsService {

    // Obtener todos los productos
    async getAll(filters = {}) {
        return await ProductsRepository.getAll(normalizeFilters(filters));
    }

    // Obtener un producto por ID
    async getById(id) {
        const product = await ProductsRepository.getById(id);

        if (!product) {
            throw new ProductNotFoundError();
        }

        return product;
    }

    // Crear un producto
    async create(productData) {
        if (productData.price < 0) {
            throw new ProductPriceNegativeError();
        }

        if (!Number.isInteger(productData.stock) || productData.stock < 0) {
            throw new ProductStockInvalidError();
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
            throw new ProductPriceNegativeError();
        }

        if (
            productData.stock !== undefined &&
            (!Number.isInteger(productData.stock) || productData.stock < 0)
        ) {
            throw new ProductStockInvalidError();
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
            throw new ProductNotFoundError();
        }

        return updatedProduct;
    }

    // Eliminar un producto
    async delete(id) {
        const deletedProduct = await ProductsRepository.delete(id);

        if (!deletedProduct) {
            throw new ProductNotFoundError();
        }

        return deletedProduct;
    }
}

export default new ProductsService();
