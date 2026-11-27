export interface User {
    username: string;
    password: string;
}

export interface Address {
    fullName: string;
    address1: string;
    city: string;
    zip: string;
    country: string;
}

export interface Card {
    name: string;
    number: string;
    /** Özet ekranında görünen biçim */
    displayedNumber: string;
    expiration: string;
    securityCode: string;
}

/** Giriş ekranındaki hazır kullanıcı */
export const defaultUser: User = {
    username: 'bod@example.com',
    password: '10203040',
};

export const testAddress: Address = {
    fullName: 'Ayse Yilmaz',
    address1: 'Ataturk Cad 1',
    city: 'Istanbul',
    zip: '34000',
    country: 'Turkey',
};

export const testCard: Card = {
    name: testAddress.fullName,
    number: '4111111111111111',
    displayedNumber: '4111 1111 1111 1111',
    expiration: '0330',
    securityCode: '123',
};

/** Katalogdaki ilk ürün */
export const backpack = {
    name: 'Sauce Labs Backpack',
    price: '$ 29.99',
};
