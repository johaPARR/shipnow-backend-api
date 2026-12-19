import MocksService from "../services/mocks.service.js";

import {
    HTTP_STATUS,
    RESPONSE_STATUS,
    SUCCESS_MESSAGES
} from "../constants/index.js";

class MocksController {

    // Obtener usuarios ficticios
    async getUsers(req, res, next) {
        try {
            const users = MocksService.getUsers(req.query.qty);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data: users
            });
        } catch (error) {
            next(error);
        }
    }

    // Obtener pedidos ficticios
    async getOrders(req, res, next) {
        try {
            const orders = MocksService.getOrders(req.query.qty);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    }

    // Obtener entregas ficticias
    async getDeliveries(req, res, next) {
        try {
            const deliveries = MocksService.getDeliveries(req.query.qty);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data: deliveries
            });
        } catch (error) {
            next(error);
        }
    }

    // Obtener todos los datos ficticios
    async getAll(req, res, next) {
        try {
            const data = MocksService.getAll(req.query.qty);

            return res.status(HTTP_STATUS.OK).json({
                status: RESPONSE_STATUS.SUCCESS,
                data
            });
        } catch (error) {
            next(error);
        }
    }

    // Insertar datos de prueba en MongoDB
    async seed(req, res, next) {
        try {
            const result = await MocksService.seed(req.query.qty);

            return res.status(HTTP_STATUS.CREATED).json({
                status: RESPONSE_STATUS.SUCCESS,
                message: SUCCESS_MESSAGES.MOCKS_SEEDED,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new MocksController();