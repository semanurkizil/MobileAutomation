import { id, byText } from '../utils/selectors.js';

/** Tüm ekranlarda ortak olan üst bar öğeleri ve işlemleri */
export default class BasePage {
    /** Üst bardaki ekran başlığı (ürün detayında ürün adını gösterir) */
    get screenTitle() { return id('productTV'); }
    get menuButton() { return id('menuIV'); }
    get cartIcon() { return id('cartRL'); }
    get cartBadge() { return id('cartTV'); }

    menuItem(text: string) {
        return byText(text);
    }

    async openMenu() {
        await this.menuButton.click();
    }

    async openMenuItem(text: string) {
        await this.openMenu();
        await this.menuItem(text).click();
    }

    async openCart() {
        await this.cartIcon.click();
    }
}
