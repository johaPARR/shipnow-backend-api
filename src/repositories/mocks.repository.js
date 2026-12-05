
import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Delivery from "../models/delivery.model.js";

class MocksRepository {

    // Insertar usuarios de prueba
    async insertUsers(users) {
        return await User.insertMany(users);
    }

    // Insertar pedidos de prueba
    async insertOrders(orders) {
        return await Order.insertMany(orders);
    }

    // Insertar entregas de prueba
    async insertDeliveries(deliveries) {
        return await Delivery.insertMany(deliveries);
    }

    // Eliminar únicamente usuarios de esta operación
    async deleteUsersByIds(ids) {
        return await User.deleteMany({
            _id: { $in: ids }
        });
    }

    // Eliminar únicamente pedidos de esta operación
    async deleteOrdersByIds(ids) {
        return await Order.deleteMany({
            _id: { $in: ids }
        });
    }

    // Eliminar únicamente entregas de esta operación
    async deleteDeliveriesByIds(ids) {
        return await Delivery.deleteMany({
            _id: { $in: ids }
        });
    }
}

export default new MocksRepository();
