import './scss/styles.scss';

import { Buyer } from './components/Buyer';
import { Catalog } from './components/Catalog';
import { Cart } from './components/Cart';
import { apiProducts } from '../src/utils/data';
import { Api } from './components/base/Api';
import { ApiClient } from './components/ApiClient';
import { API_URL } from './utils/constants';

const catalogModel = new Catalog();

catalogModel.setProducts(apiProducts.items);

console.log('Массив товаров из каталога:', catalogModel.getProducts());
console.log('Поиск по id первого товара:', catalogModel.getProductById(apiProducts.items[0].id));
console.log('Поиск несуществующего товара:', catalogModel.getProductById('не-существует'));

catalogModel.setSelectedProduct(apiProducts.items[0]);
console.log('Выбранный товар:', catalogModel.getSelectedProduct());

const cartModel = new Cart();

console.log('Пустая корзина:', cartModel.getCount());
console.log('Количество в пустой корзине:', cartModel.getCount());
console.log('Сумма пустой корзины:', cartModel.getTotal());

cartModel.addItem(apiProducts.items[0]);
cartModel.addItem(apiProducts.items[1]);

console.log('Корзина после добавления двух товаров:', cartModel.getItems());
console.log('Количество:', cartModel.getCount());
console.log('Сумма:', cartModel.getTotal());

console.log('Есть ли первый товар в корзине?', cartModel.hasItem(apiProducts.items[0].id));
console.log('Есть ли товар, которого нет?', cartModel.hasItem('не-существует'));

const freeProduct = apiProducts.items.find(item => item.price === null);
if (freeProduct) {
  cartModel.addItem(freeProduct);
  console.log('Сумма с товаром без цены:', cartModel.getTotal());
}

cartModel.removeItem(apiProducts.items[0]);
console.log('После удаления первого товара:', cartModel.getItems());
console.log('Количество после удаления:', cartModel.getCount());
console.log('Сумма после удаления:', cartModel.getTotal());

cartModel.clear();
console.log('Корзина после очистки:', cartModel.getItems());
console.log('Количество после очистки:', cartModel.getCount());

const buyerModel = new Buyer();

console.log('Валидация пустой формы:', buyerModel.validate());
console.log('Данные пустой формы:', buyerModel.getData());

buyerModel.setData({ payment: 'card', email: 'test@test.ru' });
console.log('Валидация после частичного заполнения:', buyerModel.validate());

buyerModel.setData({ phone: '+79001234567', address: 'Тюмень, ул. Республики, 1' });
console.log('Валидация полностью заполненной формы:', buyerModel.validate());
console.log('Данные покупателя целиком:', buyerModel.getData());

buyerModel.setData({ email: 'new@test.ru' });
console.log('После обновления только email:', buyerModel.getData());
buyerModel.clear();
console.log('После очистки:', buyerModel.getData());

const api = new Api(API_URL, {
  headers: { 'Content-Type': 'application/json' },
});
const apiClient = new ApiClient(api);

apiClient
  .getProducts()
  .then((res) => {
    catalogModel.setProducts(res.items);
    console.log('Каталог с сервера:', catalogModel.getProducts());
  })
  .catch((err) => console.error('Ошибка загрузки каталога:', err));