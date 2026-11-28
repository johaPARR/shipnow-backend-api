import User from "../models/user.model.js";

class UsersRepository {

    // Obtener todos los usuarios
    async getAll() {
        return await User.find()
            .select("-password -__v")
            .sort({ createdAt: -1 })
            .lean();
    }

    // Obtener un usuario por ID
    async getById(id) {
        return await User.findById(id)
            .select("-password -__v")
            .lean();
    }

    // Buscar un usuario por email
    async getByEmail(email) {
        return await User.findOne({ email })
            .select("-__v")
            .lean();
    }

    // Crear un usuario
    async create(userData) {
        const user = await User.create(userData);

        const userObject = user.toObject();

        delete userObject.password;
        delete userObject.__v;

        return userObject;
    }

    // Actualizar un usuario
    async update(id, userData) {
        return await User.findByIdAndUpdate(
            id,
            userData,
            {
                new: true,
                runValidators: true
            }
        )
        .select("-password -__v")
        .lean();
    }

    // Eliminar un usuario
    async delete(id) {
        return await User.findByIdAndDelete(id)
            .select("-password -__v")
            .lean();
    }
}

export default new UsersRepository();