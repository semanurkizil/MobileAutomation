import { $, expect } from '@wdio/globals';

describe('Login ekranı', () => {
    it('doğru bilgilerle giriş yapılabilmeli', async () => {
        // Alttaki menüden "Login" sekmesine geç
        await $('~Login').click();

        // E-posta ve şifreyi yaz
        await $('~input-email').setValue('test@ornek.com');
        await $('~input-password').setValue('Sifre1234');

        // Giriş butonuna bas
        await $('~button-LOGIN').click();

        // Başarılı mesajını kontrol et
        await expect($('id=com.wdiodemoapp:id/alert_title')).toHaveText('Success');
        await expect($('id=android:id/message')).toHaveText('You are logged in!');

        // Uyarıyı kapat
        await $('id=android:id/button1').click();
    });
});
