import type {
    IApi,
    IProductResponse,
    IOrderRequest,
    IOrderResponse,
} from '../types';

export class ApiClient {
    constructor(private api: IApi) {}

    getProducts(): Promise<IProductResponse> {
        return this.api.get<IProductResponse>('/product/');
    }

    postOrder(data: IOrderRequest): Promise<IOrderResponse> {
    return this.api.post<IOrderResponse>('/order/', data);
  }
}