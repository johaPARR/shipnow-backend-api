
import Product from "../models/product.model.js";

class ProductsRepository {

    // Obtener todos los productos
    async getAll(filters = {}) {
        const query = {};

        if (filters.status) {
            query.status = filters.status;
        }

        if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
            query.price = {};

            if (filters.minPrice !== undefined) {
                query.price.$gte = filters.minPrice;
            }

            if (filters.maxPrice !== undefined) {
                query.price.$lte = filters.maxPrice;
            }
        }

        if (filters.inStock === true) {
            query.stock = { $gt: 0 };
        }

        return await Product.find(query)
            .select("-__v")
            .sort({ createdAt: -1 })
            .lean();
    }

    // Obtener un producto por ID
    async getById(id) {
        return await Product.findById(id)
            .select("-__v")
            .lean();
    }

    // Crear un producto
    async create(productData) {
        const product = await Product.create(productData);

        return product.toObject();
    }

    // Actualizar un producto
    async update(id, productData) {
        return await Product.findByIdAndUpdate(
            id,
            productData,
            {
                new: true,
                runValidators: true
            }
        )
        .select("-__v")
        .lean();
    }

    // Eliminar un producto
    async delete(id) {
        return await Product.findByIdAndDelete(id)
            .select("-__v")
            .lean();
    }
}

export default new ProductsRepository();
