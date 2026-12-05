import ProductsRepository from "../repositories/products.repository.js";
import AppError from "../utils/app-error.js";
import {
    ERROR_MESSAGES,
    HTTP_STATUS,
    PRODUCT_STATUS
} from "../constants/index.js";

// Convierte un query param (siempre llega como string) en número
const parseNumberFilter = (value) => {
    const number = Number(value);

    if (value === "" || Number.isNaN(number)) {
        throw new AppError(
            ERROR_MESSAGES.INVALID_FILTER_VALUE,
            HTTP_STATUS.BAD_REQUEST
        );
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
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        return product;
    }

    // Crear un producto
    async create(productData) {
        if (productData.price < 0) {
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_PRICE_NEGATIVE,
                HTTP_STATUS.BAD_REQUEST
            );
        }

        if (!Number.isInteger(productData.stock) || productData.stock < 0) {
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_STOCK_INVALID,
                HTTP_STATUS.BAD_REQUEST
            );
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
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_PRICE_NEGATIVE,
                HTTP_STATUS.BAD_REQUEST
            );
        }

        if (
            productData.stock !== undefined &&
            (!Number.isInteger(productData.stock) || productData.stock < 0)
        ) {
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_STOCK_INVALID,
                HTTP_STATUS.BAD_REQUEST
            );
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
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        return updatedProduct;
    }

    // Eliminar un producto
    async delete(id) {
        const deletedProduct = await ProductsRepository.delete(id);

        if (!deletedProduct) {
            throw new AppError(
                ERROR_MESSAGES.PRODUCT_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        return deletedProduct;
    }
}

export default new ProductsService();
