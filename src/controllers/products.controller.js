
import ProductsService from "../services/products.service.js";

class ProductsController {

    // Obtener todos los productos
    async getAll(req, res) {
        try {
            const products = await ProductsService.getAll(req.query);

            return res.status(200).json({
                status: "success",
                results: products.length,
                data: products
            });

        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Obtener un producto por ID
    async getById(req, res) {
        try {
            const { id } = req.params;

            const product = await ProductsService.getById(id);

            return res.status(200).json({
                status: "success",
                data: product
            });

        } catch (error) {
            const statusCode = error.message === "Product not found." ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Crear un producto
    async create(req, res) {
        try {
            const newProduct = await ProductsService.create(req.body);

            return res.status(201).json({
                status: "success",
                message: "Product created successfully.",
                data: newProduct
            });

        } catch (error) {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Actualizar un producto
    async update(req, res) {
        try {
            const { id } = req.params;

            const updatedProduct = await ProductsService.update(id, req.body);

            return res.status(200).json({
                status: "success",
                message: "Product updated successfully.",
                data: updatedProduct
            });

        } catch (error) {
            const statusCode = error.message === "Product not found." ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Eliminar un producto
    async delete(req, res) {
        try {
            const { id } = req.params;

            const deletedProduct = await ProductsService.delete(id);

            return res.status(200).json({
                status: "success",
                message: "Product deleted successfully.",
                data: deletedProduct
            });

        } catch (error) {
            const statusCode = error.message === "Product not found." ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new ProductsController();
