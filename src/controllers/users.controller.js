import UsersService from "../services/users.service.js";

class UsersController {

    // Obtener todos los usuarios
    async getAll(req, res) {
        try {
            const users = await UsersService.getAll();

            return res.status(200).json({
                status: "success",
                results: users.length,
                data: users
            });

        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Obtener un usuario por ID
    async getById(req, res) {
        try {
            const { id } = req.params;
            const user = await UsersService.getById(id);

            return res.status(200).json({
                status: "success",
                data: user
            });

        } catch (error) {
            const statusCode = error.message === "User not found." ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Crear un usuario
    async create(req, res) {
        try {
            const newUser = await UsersService.create(req.body);

            return res.status(201).json({
                status: "success",
                message: "User created successfully.",
                data: newUser
            });

        } catch (error) {
            const statusCode = error.message === "Email already registered."
                ? 409
                : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Actualizar un usuario
    async update(req, res) {
        try {
            const { id } = req.params;
            const updatedUser = await UsersService.update(id, req.body);

            return res.status(200).json({
                status: "success",
                message: "User updated successfully.",
                data: updatedUser
            });

        } catch (error) {
            const statusCode = error.message === "User not found." ? 404 : 400;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }

    // Eliminar un usuario
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedUser = await UsersService.delete(id);

            return res.status(200).json({
                status: "success",
                message: "User deleted successfully.",
                data: deletedUser
            });

        } catch (error) {
            const statusCode = error.message === "User not found." ? 404 : 500;

            return res.status(statusCode).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new UsersController();