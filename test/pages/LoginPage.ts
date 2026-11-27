import BasePage from './BasePage.js';
import { id } from '../utils/selectors.js';
import { defaultUser } from '../data/testData.js';

class LoginPage extends BasePage {
    get usernameInput() { return id('nameET'); }
    get passwordInput() { return id('passwordET'); }
    get loginButton() { return id('loginBtn'); }
    get usernameError() { return id('nameErrorTV'); }
    get passwordError() { return id('passwordErrorTV'); }
    /** Ekrandaki hazır kullanıcı kısayolları */
    get defaultUserShortcut() { return id('username1TV'); }
    get lockedUserShortcut() { return id('username2TV'); }

    /** Menüden giriş ekranını açar */
    async open() {
        await this.openMenuItem('Log In');
        await this.waitForLoaded();
    }

    async waitForLoaded() {
        await this.loginButton.waitForDisplayed();
    }

    async login(username = defaultUser.username, password = defaultUser.password) {
        if (username) await this.usernameInput.setValue(username);
        if (password) await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }

    async submit() {
        await this.loginButton.click();
    }

    /** Hazır kullanıcı kısayoluna dokunup giriş yapar */
    async loginWithDefaultUser() {
        await this.defaultUserShortcut.click();
        await this.submit();
    }

    async loginWithLockedUser() {
        await this.lockedUserShortcut.click();
        await this.submit();
    }
}

export default new LoginPage();
