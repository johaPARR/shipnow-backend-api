import ProductsService from "../services/products.service.js";
import {
    HTTP_STATUS,
    RESPONSE_STATUS,
    SUCCESS_MESSAGES
} from "../constants/index.js";

class ProductsController {

    // Obtener todos los productos
    async getAll(req, res, next) {
        try {
            const products = await ProductsService.getAll(req.query);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                results: products.length,
                data: products
            });

        } catch (error) {
            return next(error);
        }
    }

    // Obtener un producto por ID
    async getById(req, res, next) {
        try {
            const { id } = req.params;

            const product = await ProductsService.getById(id);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data: product
            });

        } catch (error) {
            return next(error);
        }
    }

    // Crear un producto
    async create(req, res, next) {
        try {
            const newProduct = await ProductsService.create(req.body);

            return res.status(HTTP_STATUS.CREATED).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.PRODUCT_CREATED,
                data: newProduct
            });

        } catch (error) {
            return next(error);
        }
    }

    // Actualizar un producto
    async update(req, res, next) {
        try {
            const { id } = req.params;

            const updatedProduct = await ProductsService.update(id, req.body);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.PRODUCT_UPDATED,
                data: updatedProduct
            });

        } catch (error) {
            return next(error);
        }
    }

    // Eliminar un producto
    async delete(req, res, next) {
        try {
            const { id } = req.params;

            const deletedProduct = await ProductsService.delete(id);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.PRODUCT_DELETED,
                data: deletedProduct
            });

        } catch (error) {
            return next(error);
        }
    }
}

export default new ProductsController();
