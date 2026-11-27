import { $, $$ } from '@wdio/globals';

export const APP_ID = 'com.saucelabs.mydemoapp.android';

/** resource-id ile tek öğe bulur: id('cartBt') */
export const id = (name: string) => $(`id=${APP_ID}:id/${name}`);

/** resource-id ile tüm eşleşen öğeleri bulur */
export const ids = (name: string) => $$(`id=${APP_ID}:id/${name}`);

/** Görünen metne göre öğe bulur */
export const byText = (text: string) => $(`android=new UiSelector().text("${text}")`);
