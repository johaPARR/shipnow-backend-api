import AppError from "./app-error.js";
import { ERROR_CODES } from "../constants/error-dictionary.js";

// Crea una clase de error del dominio ligada a un código del diccionario.
const defineDomainError = (name, code) => {
    const DomainError = class extends AppError {
        constructor(details) {
            super(code, details);
            this.name = name;
        }
    };

    Object.defineProperty(DomainError, "name", { value: name });

    return DomainError;
};

// Productos
export const ProductNotFoundError = defineDomainError("ProductNotFoundError", ERROR_CODES.PRODUCT_NOT_FOUND);
export const ProductPriceNegativeError = defineDomainError("ProductPriceNegativeError", ERROR_CODES.PRODUCT_PRICE_NEGATIVE);
export const ProductStockInvalidError = defineDomainError("ProductStockInvalidError", ERROR_CODES.PRODUCT_STOCK_INVALID);
export const InvalidFilterValueError = defineDomainError("InvalidFilterValueError", ERROR_CODES.INVALID_FILTER_VALUE);

// Usuarios
export const UserNotFoundError = defineDomainError("UserNotFoundError", ERROR_CODES.USER_NOT_FOUND);
export const EmailRequiredError = defineDomainError("EmailRequiredError", ERROR_CODES.EMAIL_REQUIRED);
export const EmailAlreadyRegisteredError = defineDomainError("EmailAlreadyRegisteredError", ERROR_CODES.EMAIL_ALREADY_REGISTERED);
export const PasswordTooShortError = defineDomainError("PasswordTooShortError", ERROR_CODES.PASSWORD_TOO_SHORT);

// Pedidos y entregas
export const OrderNotFoundError = defineDomainError("OrderNotFoundError", ERROR_CODES.ORDER_NOT_FOUND);
export const InvalidOrderStatusError = defineDomainError("InvalidOrderStatusError", ERROR_CODES.INVALID_ORDER_STATUS);
export const DeliveryNotFoundError = defineDomainError("DeliveryNotFoundError", ERROR_CODES.DELIVERY_NOT_FOUND);
export const InvalidDeliveryStatusError = defineDomainError("InvalidDeliveryStatusError", ERROR_CODES.INVALID_DELIVERY_STATUS);

// Mocks
export const InvalidMockQuantityError = defineDomainError("InvalidMockQuantityError", ERROR_CODES.MOCK_INVALID_QUANTITY);
export const NegativeMockValueError = defineDomainError("NegativeMockValueError", ERROR_CODES.MOCK_NEGATIVE_VALUE);
export const MockSeedFailedError = defineDomainError("MockSeedFailedError", ERROR_CODES.MOCK_SEED_FAILED);

// Generales (los usa el notFoundHandler)
export const RouteNotFoundError = defineDomainError("RouteNotFoundError", ERROR_CODES.ROUTE_NOT_FOUND);