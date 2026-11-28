import UsersRepository from "../repositories/users.repository.js";
import bcrypt from "bcryptjs";

class UsersService {

    // Obtener todos los usuarios
    async getAll() {
        return await UsersRepository.getAll();
    }

    // Obtener un usuario por ID
    async getById(id) {
        const user = await UsersRepository.getById(id);

        if (!user) {
            throw new Error("User not found.");
        }

        return user;
    }

    // Crear un usuario
    async create(userData) {
        const email = userData.email.toLowerCase().trim();

        const existingUser = await UsersRepository.getByEmail(email);

        if (existingUser) {
            throw new Error("Email already registered.");
        }

        if (!userData.password || userData.password.length < 8) {
            throw new Error("Password must contain at least 8 characters.");
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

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
            throw new Error("User not found.");
        }

        const dataToUpdate = { ...userData };

        if (dataToUpdate.email) {
            dataToUpdate.email = dataToUpdate.email.toLowerCase().trim();

            const existingUser = await UsersRepository.getByEmail(
                dataToUpdate.email
            );

            if (existingUser && existingUser._id.toString() !== id) {
                throw new Error("Email already registered.");
            }
        }

        if (dataToUpdate.password) {
            if (dataToUpdate.password.length < 8) {
                throw new Error("Password must contain at least 8 characters.");
            }

            dataToUpdate.password = await bcrypt.hash(
                dataToUpdate.password,
                10
            );
        }

        return await UsersRepository.update(id, dataToUpdate);
    }

    // Eliminar un usuario
    async delete(id) {
        const deletedUser = await UsersRepository.delete(id);

        if (!deletedUser) {
            throw new Error("User not found.");
        }

        return deletedUser;
    }
}

export default new UsersService();