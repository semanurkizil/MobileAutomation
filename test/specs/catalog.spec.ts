import { expect } from '@wdio/globals';
import { resetApp } from '../utils/app.js';
import { backpack } from '../data/testData.js';
import CatalogPage from '../pages/CatalogPage.js';
import ProductPage from '../pages/ProductPage.js';

describe('Ürün kataloğu', () => {
    beforeEach(resetApp);

    it('uygulama açılınca ürün listesi görünmeli', async () => {
        await expect(CatalogPage.screenTitle).toHaveText('Products');
        expect((await CatalogPage.productImages).length).toBeGreaterThan(0);
        expect((await CatalogPage.getVisibleTitles())[0]).toBe(backpack.name);
    });

    it('fiyata göre artan sıralanabilmeli', async () => {
        await CatalogPage.sortBy('priceAsc');

        const prices = await CatalogPage.getVisiblePrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
        // En ucuz ürün en üstte olmalı
        expect((await CatalogPage.getVisibleTitles())[0]).toBe('Sauce Labs Onesie');
        expect(prices[0]).toBe(7.99);
    });

    it('fiyata göre azalan sıralanabilmeli', async () => {
        await CatalogPage.sortBy('priceDesc');

        const prices = await CatalogPage.getVisiblePrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
        // En pahalı ürün en üstte olmalı
        expect((await CatalogPage.getVisibleTitles())[0]).toBe('Sauce Labs Fleece Jacket');
        expect(prices[0]).toBe(49.99);
    });

    it('isme göre azalan sıralanabilmeli', async () => {
        await CatalogPage.sortBy('nameDesc');

        const titles = await CatalogPage.getVisibleTitles();
        expect(titles).toEqual([...titles].sort().reverse());
        expect(titles[0]).toBe('Test.allTheThings() T-Shirt (yellow)');
    });

    it('ürün detayında başlık, fiyat ve adet görünmeli', async () => {
        await CatalogPage.openProduct(0);

        await expect(ProductPage.screenTitle).toHaveText(backpack.name);
        await expect(ProductPage.price).toHaveText(backpack.price);
        await expect(ProductPage.quantity).toHaveText('1');
    });

    it('ürün adedi artırılıp azaltılabilmeli', async () => {
        await CatalogPage.openProduct(0);

        await ProductPage.increaseQuantity(2);
        await expect(ProductPage.quantity).toHaveText('3');

        await ProductPage.decreaseQuantity();
        await expect(ProductPage.quantity).toHaveText('2');
    });
});
