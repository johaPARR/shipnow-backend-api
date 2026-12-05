import UsersRepository from "../repositories/users.repository.js";
import bcrypt from "bcryptjs";
import AppError from "../utils/app-error.js";
import { ERROR_MESSAGES, HTTP_STATUS } from "../constants/index.js";

const PASSWORD_MIN_LENGTH = 8;
const SALT_ROUNDS = 10;

// Valida que el email exista y sea un string antes de normalizarlo
const normalizeEmail = (email) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new AppError(
            ERROR_MESSAGES.EMAIL_REQUIRED,
            HTTP_STATUS.BAD_REQUEST
        );
    }

    return email.toLowerCase().trim();
};

// Valida que la contraseña sea un string con la longitud mínima
const validatePassword = (password) => {
    if (typeof password !== "string" || password.length < PASSWORD_MIN_LENGTH) {
        throw new AppError(
            ERROR_MESSAGES.PASSWORD_TOO_SHORT,
            HTTP_STATUS.BAD_REQUEST
        );
    }
};

class UsersService {

    // Obtener todos los usuarios
    async getAll() {
        return await UsersRepository.getAll();
    }

    // Obtener un usuario por ID
    async getById(id) {
        const user = await UsersRepository.getById(id);

        if (!user) {
            throw new AppError(
                ERROR_MESSAGES.USER_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        return user;
    }

    // Crear un usuario
    async create(userData) {
        // Primero se validan los datos, antes de consultar la base
        const email = normalizeEmail(userData.email);

        validatePassword(userData.password);

        const existingUser = await UsersRepository.getByEmail(email);

        if (existingUser) {
            throw new AppError(
                ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
                HTTP_STATUS.CONFLICT
            );
        }

        const hashedPassword = await bcrypt.hash(
            userData.password,
            SALT_ROUNDS
        );

        return await UsersRepository.create({
            ...userData,
            email,
            password: hashedPassword
        });
    }

    // Actualizar un usuario
    async update(id, userData) {
        const user = await UsersRepository.getById(id);

        if (!user) {
            throw new AppError(
                ERROR_MESSAGES.USER_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        const dataToUpdate = { ...userData };

        if (dataToUpdate.email !== undefined) {
            dataToUpdate.email = normalizeEmail(dataToUpdate.email);

            const existingUser = await UsersRepository.getByEmail(
                dataToUpdate.email
            );

            if (existingUser && existingUser._id.toString() !== id) {
                throw new AppError(
                    ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
                    HTTP_STATUS.CONFLICT
                );
            }
        }

        if (dataToUpdate.password !== undefined) {
            validatePassword(dataToUpdate.password);

            dataToUpdate.password = await bcrypt.hash(
                dataToUpdate.password,
                SALT_ROUNDS
            );
        }

        return await UsersRepository.update(id, dataToUpdate);
    }

    // Eliminar un usuario
    async delete(id) {
        const deletedUser = await UsersRepository.delete(id);

        if (!deletedUser) {
            throw new AppError(
                ERROR_MESSAGES.USER_NOT_FOUND,
                HTTP_STATUS.NOT_FOUND
            );
        }

        return deletedUser;
    }
}

export default new UsersService();