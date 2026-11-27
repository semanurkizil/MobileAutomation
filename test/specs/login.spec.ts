import { expect } from '@wdio/globals';
import { resetApp } from '../utils/app.js';
import { defaultUser } from '../data/testData.js';
import LoginPage from '../pages/LoginPage.js';
import CatalogPage from '../pages/CatalogPage.js';

describe('Giriş', () => {
    beforeEach(async () => {
        await resetApp();
        await LoginPage.open();
    });

    it('doğru bilgilerle giriş yapılabilmeli', async () => {
        await LoginPage.login(defaultUser.username, defaultUser.password);

        // Girişten sonra katalog açılır ve menüde "Log Out" görünür
        await expect(CatalogPage.productList).toBeDisplayed();
        await CatalogPage.openMenu();
        await expect(CatalogPage.menuItem('Log Out')).toBeDisplayed();
    });

    it('kullanıcı adı boşsa hata vermeli', async () => {
        await LoginPage.submit();

        await expect(LoginPage.usernameError).toHaveText('Username is required');
    });

    it('şifre boşsa hata vermeli', async () => {
        await LoginPage.login(defaultUser.username, '');

        await expect(LoginPage.passwordError).toHaveText('Enter Password');
    });

    it('kilitli kullanıcı giriş yapamamalı', async () => {
        await LoginPage.loginWithLockedUser();

        await expect(LoginPage.passwordError).toHaveText('Sorry this user has been locked out.');
    });
});
