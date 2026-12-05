import UsersService from "../services/users.service.js";
import {
    HTTP_STATUS,
    RESPONSE_STATUS,
    SUCCESS_MESSAGES
} from "../constants/index.js";

class UsersController {

    // Obtener todos los usuarios
    async getAll(req, res, next) {
        try {
            const users = await UsersService.getAll();

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                results: users.length,
                data: users
            });

        } catch (error) {
            return next(error);
        }
    }

    // Obtener un usuario por ID
    async getById(req, res, next) {
        try {
            const { id } = req.params;
            const user = await UsersService.getById(id);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data: user
            });

        } catch (error) {
            return next(error);
        }
    }

    // Crear un usuario
    async create(req, res, next) {
        try {
            const newUser = await UsersService.create(req.body);

            return res.status(HTTP_STATUS.CREATED).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.USER_CREATED,
                data: newUser
            });

        } catch (error) {
            return next(error);
        }
    }

    // Actualizar un usuario
    async update(req, res, next) {
        try {
            const { id } = req.params;
            const updatedUser = await UsersService.update(id, req.body);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.USER_UPDATED,
                data: updatedUser
            });

        } catch (error) {
            return next(error);
        }
    }

    // Eliminar un usuario
    async delete(req, res, next) {
        try {
            const { id } = req.params;
            const deletedUser = await UsersService.delete(id);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.USER_DELETED,
                data: deletedUser
            });

        } catch (error) {
            return next(error);
        }
    }
}

export default new UsersController();