import { expect } from '@wdio/globals';
import { resetApp } from '../utils/app.js';
import { backpack } from '../data/testData.js';
import CatalogPage from '../pages/CatalogPage.js';
import ProductPage from '../pages/ProductPage.js';
import CartPage from '../pages/CartPage.js';

describe('Sepet', () => {
    beforeEach(resetApp);

    it('ürün sepete eklenince sepet rozeti güncellenmeli', async () => {
        await CatalogPage.openProduct(0);
        await ProductPage.addToCart(2);

        await expect(ProductPage.cartBadge).toHaveText('2');
    });

    it('sepette ürün, adet ve toplam tutar doğru görünmeli', async () => {
        await CatalogPage.openProduct(0);
        await ProductPage.addToCart(2);
        await CartPage.open();

        await expect(CartPage.screenTitle).toHaveText('My Cart');
        await expect(CartPage.itemTitle).toHaveText(backpack.name);
        await expect(CartPage.itemQuantity).toHaveText('2');
        await expect(CartPage.itemCount).toHaveText('2 Items');
        await expect(CartPage.totalPrice).toHaveText('$ 59.98');
    });

    it('sepette adet artırılınca toplam güncellenmeli', async () => {
        await CatalogPage.openProduct(0);
        await ProductPage.addToCart(1);
        await CartPage.open();

        await CartPage.increaseQuantity();

        await expect(CartPage.itemCount).toHaveText('2 Items');
        await expect(CartPage.totalPrice).toHaveText('$ 59.98');
    });

    it('ürün sepetten çıkarılabilmeli', async () => {
        await CatalogPage.openProduct(0);
        await ProductPage.addToCart(1);
        await CartPage.open();

        await CartPage.removeItem();

        await expect(CartPage.removeButton).not.toBeDisplayed();
        await expect(CartPage.cartBadge).not.toBeDisplayed();
    });
});
