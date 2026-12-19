import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { faker } from "@faker-js/faker";

import MocksRepository from "../repositories/mocks.repository.js";

import {
    USER_ROLES,
    ORDER_STATUS,
    ORDER_PRIORITY,
    DELIVERY_STATUS
} from "../constants/index.js";

import AppError from "../utils/app-error.js";
import {
    InvalidMockQuantityError,
    MockSeedFailedError,
    NegativeMockValueError
} from "../utils/domain-errors.js";

const DEFAULT_QTY = 10;
const MIN_QTY = 2;
const MAX_QTY = 100;
const SALT_ROUNDS = 10;

class MocksService {

    // Validar cantidad de registros solicitados.
    // Responde con un error distinto según el problema:
    // negativo, no numérico/decimal o fuera del rango permitido.
    validateQty(qty) {
        if (qty === undefined) {
            return DEFAULT_QTY;
        }

        const details = {
            field: "qty",
            received: qty,
            min: MIN_QTY,
            max: MAX_QTY
        };

        const isBlank = typeof qty === "string" && qty.trim() === "";
        const quantity = Number(qty);

        if (isBlank || !Number.isInteger(quantity)) {
            throw new InvalidMockQuantityError(details);
        }

        if (quantity < 0) {
            throw new NegativeMockValueError(details);
        }

        if (quantity < MIN_QTY || quantity > MAX_QTY) {
            throw new InvalidMockQuantityError(details);
        }

        return quantity;
    }

    // Generar un usuario ficticio
    generateUser(role) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();

        return {
            _id: new mongoose.Types.ObjectId(),
            firstName,
            lastName,
            email: `${firstName}.${lastName}.${faker.string.alphanumeric(8)}@shipnow.test`.toLowerCase(),
            password: faker.internet.password({ length: 12 }),
            role
        };
    }

    // Generar usuarios y repartidores
    generateUsers(qty) {
        const users = [];

        for (let i = 0; i < qty; i++) {
            const role = i === 1
                ? USER_ROLES.COURIER
                : USER_ROLES.USER;

            users.push(this.generateUser(role));
        }

        return users;
    }

    // Generar pedidos ficticios
    generateOrders(qty, users) {
        const clients = users.filter(
            user => user.role === USER_ROLES.USER
        );

        return Array.from({ length: qty }, () => {
            const user = faker.helpers.arrayElement(clients);

            const items = Array.from(
                { length: faker.number.int({ min: 1, max: 3 }) },
                () => ({
                    productName: faker.commerce.productName(),
                    quantity: faker.number.int({ min: 1, max: 5 }),
                    unitPrice: faker.number.float({
                        min: 1000,
                        max: 50000,
                        fractionDigits: 2
                    })
                })
            );

            const total = items.reduce(
                (sum, item) => sum + item.quantity * item.unitPrice,
                0
            );

            return {
                _id: new mongoose.Types.ObjectId(),
                user: user._id,
                items,
                total: Number(total.toFixed(2)),
                status: faker.helpers.arrayElement(
                    Object.values(ORDER_STATUS)
                ),
                priority: faker.helpers.arrayElement(
                    Object.values(ORDER_PRIORITY)
                )
            };
        });
    }

    // Generar entregas con estados coherentes con los pedidos
    generateDeliveries(orders, users) {
        const couriers = users.filter(
            user => user.role === USER_ROLES.COURIER
        );

        const deliveryStatusByOrder = {
            [ORDER_STATUS.PENDING]: DELIVERY_STATUS.PENDING,
            [ORDER_STATUS.CONFIRMED]: DELIVERY_STATUS.ASSIGNED,
            [ORDER_STATUS.PREPARING]: DELIVERY_STATUS.ASSIGNED,
            [ORDER_STATUS.IN_TRANSIT]: DELIVERY_STATUS.IN_TRANSIT,
            [ORDER_STATUS.DELIVERED]: DELIVERY_STATUS.DELIVERED,
            [ORDER_STATUS.CANCELLED]: DELIVERY_STATUS.CANCELLED
        };

        return orders.map(order => {
            const needsCourier = ![
                ORDER_STATUS.PENDING,
                ORDER_STATUS.CANCELLED
            ].includes(order.status);

            const courier = needsCourier
                ? faker.helpers.arrayElement(couriers)
                : null;

            return {
                _id: new mongoose.Types.ObjectId(),
                order: order._id,
                courier: courier ? courier._id : null,
                address: faker.location.streetAddress(),
                status: deliveryStatusByOrder[order.status]
            };
        });
    }

    // Generar todos los datos sin guardarlos en MongoDB
    generateMockData(qty = DEFAULT_QTY) {
        const quantity = this.validateQty(qty);

        const users = this.generateUsers(quantity);

        const orders = this.generateOrders(quantity, users);

        const deliveries = this.generateDeliveries(orders, users);

        return {
            users,
            orders,
            deliveries
        };
    }

    // Obtener usuarios ficticios sin exponer contraseñas
    getUsers(qty) {
        const { users } = this.generateMockData(qty);

        return users.map(({ password, ...user }) => user);
    }

    // Obtener pedidos ficticios
    getOrders(qty) {
        const { orders } = this.generateMockData(qty);

        return orders;
    }

    // Obtener entregas ficticias
    getDeliveries(qty) {
        const { deliveries } = this.generateMockData(qty);

        return deliveries;
    }

    // Obtener todos los datos ficticios
    getAll(qty) {
        const data = this.generateMockData(qty);

        return {
            users: data.users.map(({ password, ...user }) => user),
            orders: data.orders,
            deliveries: data.deliveries
        };
    }

    // Insertar datos de prueba en MongoDB con protección ante errores.
    // La cantidad se valida antes de tocar la base de datos.
    async seed(qty = DEFAULT_QTY) {
        const data = this.generateMockData(qty);

        let stage = "hashing";

        try {
            // Hashear las contraseñas antes de guardar los usuarios
            const usersToInsert = await Promise.all(
                data.users.map(async user => ({
                    ...user,
                    password: await bcrypt.hash(
                        user.password,
                        SALT_ROUNDS
                    )
                }))
            );

            // Primero insertar usuarios y repartidores
            stage = "users";
            const insertedUsers = await MocksRepository.insertUsers(
                usersToInsert
            );

            // Después insertar pedidos relacionados con los usuarios
            stage = "orders";
            const insertedOrders = await MocksRepository.insertOrders(
                data.orders
            );

            // Finalmente insertar entregas relacionadas con pedidos y repartidores
            stage = "deliveries";
            const insertedDeliveries = await MocksRepository.insertDeliveries(
                data.deliveries
            );

            return {
                inserted: {
                    users: insertedUsers.length,
                    orders: insertedOrders.length,
                    deliveries: insertedDeliveries.length
                },
                collections: {
                    users: "users",
                    orders: "orders",
                    deliveries: "deliveries"
                }
            };

        } catch (error) {
            // Un error del dominio ya viene listo para el middleware
            if (error instanceof AppError) {
                throw error;
            }

            // Revertir únicamente los registros de esta ejecución
            const rollbackResults = await Promise.allSettled([
                MocksRepository.deleteDeliveriesByIds(
                    data.deliveries.map(delivery => delivery._id)
                ),
                MocksRepository.deleteOrdersByIds(
                    data.orders.map(order => order._id)
                ),
                MocksRepository.deleteUsersByIds(
                    data.users.map(user => user._id)
                )
            ]);

            const rollbackFailed = rollbackResults.some(
                result => result.status === "rejected"
            );

            // El detalle técnico queda en el log; al cliente solo la etapa
            console.error("Mock seed failed:", error);

            throw new MockSeedFailedError({
                stage,
                rollback: rollbackFailed ? "incomplete" : "completed"
            });
        }
    }
}

export default new MocksService();
