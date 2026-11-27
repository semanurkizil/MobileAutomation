import { expect } from '@wdio/globals';
import { resetApp } from '../utils/app.js';
import { backpack, testAddress, testCard } from '../data/testData.js';
import CatalogPage from '../pages/CatalogPage.js';
import ProductPage from '../pages/ProductPage.js';
import CartPage from '../pages/CartPage.js';
import LoginPage from '../pages/LoginPage.js';
import ShippingAddressPage from '../pages/checkout/ShippingAddressPage.js';
import PaymentPage from '../pages/checkout/PaymentPage.js';
import ReviewOrderPage from '../pages/checkout/ReviewOrderPage.js';
import CheckoutCompletePage from '../pages/checkout/CheckoutCompletePage.js';

describe('Ödeme', () => {
    beforeEach(async () => {
        await resetApp();
        await CatalogPage.openProduct(0);
        await ProductPage.addToCart(1);
        await CartPage.open();
        await CartPage.proceedToCheckout();
    });

    it('giriş yapmamış kullanıcı giriş ekranına yönlendirilmeli', async () => {
        await expect(LoginPage.loginButton).toBeDisplayed();
    });

    it('adres alanları boşsa hata mesajları görünmeli', async () => {
        await LoginPage.loginWithDefaultUser();
        await ShippingAddressPage.goToPayment();

        await expect(ShippingAddressPage.fullNameError).toHaveText('Please provide your full name.');
        await expect(ShippingAddressPage.address1Error).toHaveText('Please provide your address.');
        await expect(ShippingAddressPage.cityError).toHaveText('Please provide your city.');
        await expect(ShippingAddressPage.zipError).toBeDisplayed();
        await expect(ShippingAddressPage.countryError).toBeDisplayed();
    });

    it('sipariş baştan sona tamamlanabilmeli', async () => {
        await LoginPage.loginWithDefaultUser();

        await ShippingAddressPage.fillAddress(testAddress);
        await ShippingAddressPage.goToPayment();
        await expect(PaymentPage.header).toHaveText('Enter a payment method');

        await PaymentPage.fillPayment(testCard);
        await PaymentPage.reviewOrder();

        // Özet ekranı
        await expect(ReviewOrderPage.header).toHaveText('Review your order');
        await expect(ReviewOrderPage.itemTitle).toHaveText(backpack.name);
        await expect(ReviewOrderPage.fullName).toHaveText(testAddress.fullName);
        await expect(ReviewOrderPage.address).toHaveText(testAddress.address1);
        await expect(ReviewOrderPage.cardNumber).toHaveText(testCard.displayedNumber);
        await expect(ReviewOrderPage.itemCount).toHaveText('1 Items');
        await expect(ReviewOrderPage.totalAmount).toHaveText('$ 35.98'); // 29.99 + 5.99 kargo

        await ReviewOrderPage.placeOrder();

        await expect(CheckoutCompletePage.header).toHaveText('Checkout Complete');
        await expect(CheckoutCompletePage.thankYouMessage).toHaveText('Thank you for your order');

        await CheckoutCompletePage.continueShopping();
        await expect(CatalogPage.productList).toBeDisplayed();
    });
});
