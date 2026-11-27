import fs from 'node:fs';
import path from 'node:path';

// `npm run test:record` ile çalıştırılınca her test ayrı bir videoya kaydedilir
const RECORD = process.env.RECORD === '1';
const VIDEO_DIR = path.join(process.cwd(), 'videos');

// Videoların eğitim akışına göre sıralanması için klasör numaraları
const SPEC_ORDER: Record<string, string> = {
    login: '1-giris',
    catalog: '2-katalog',
    cart: '3-sepet',
    checkout: '4-odeme',
};
let testCounter = 0;
let recording = false;

// Kayıt modunda her tıklama/yazmadan sonra bekleme (izleyenler adımları takip edebilsin)
const DEMO_DELAY = Number(process.env.DEMO_DELAY ?? 800);
const SLOWED_COMMANDS = new Set(['click', 'setValue', 'addValue']);

async function startRecording() {
    if (!RECORD || recording) return;
    await driver.startRecordingScreen({ timeLimit: 300 }); // test başına en fazla 5 dk
    recording = true;
}

/** Ekrana dokunulan noktayı emülatörde görünür yapar (1) veya kapatır (0) */
const showTouches = (value: '0' | '1') =>
    driver.execute('mobile: shell', { command: 'settings', args: ['put', 'system', 'show_touches', value] });

const safeName = (text: string) => text.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

export const config: WebdriverIO.Config = {
    runner: 'local',
    tsConfigPath: './tsconfig.json',

    // Hangi test dosyaları çalışacak
    specs: ['./test/specs/**/*.ts'],
    maxInstances: 1,

    // Test edilecek cihaz ve uygulama
    capabilities: [
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'Android Emulator',
            'appium:app': path.join(process.cwd(), 'apps', 'my-demo-app.apk'),
            'appium:appPackage': 'com.saucelabs.mydemoapp.android',
            'appium:appActivity': 'com.saucelabs.mydemoapp.android.view.activities.SplashActivity',
            'appium:appWaitActivity': 'com.saucelabs.mydemoapp.android.view.activities.*',
            'appium:autoGrantPermissions': true,
            'appium:newCommandTimeout': 240,
        },
    ],

    logLevel: 'warn',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 2,

    // Appium sunucusunu WebdriverIO kendisi başlatıp kapatır
    services: [
        [
            'appium',
            {
                args: { relaxedSecurity: true },
                logPath: './logs',
            },
        ],
    ],

    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 120000,
    },

    // ---- Ekran kaydı (yalnızca RECORD=1 iken) ----
    before: async () => {
        if (RECORD) await showTouches('1');
    },

    after: async () => {
        if (RECORD) await showTouches('0');
    },

    // Kayıt beforeEach'ten başlar, böylece hazırlık adımları da videoda görünür
    // (Mocha'da hook adı test.title içinde gelir: '"before each" hook for ...')
    beforeHook: async (test) => {
        if (test.title?.includes('before each')) await startRecording();
    },

    beforeTest: startRecording, // beforeEach olmayan dosyalar için

    afterCommand: async (commandName) => {
        if (RECORD && SLOWED_COMMANDS.has(commandName)) await driver.pause(DEMO_DELAY);
    },

    afterTest: async (test, _context, { passed }) => {
        if (!RECORD || !recording) return;
        await driver.pause(1500); // son ekran videoda görünsün
        const video = await driver.stopRecordingScreen(); // base64 mp4
        recording = false;

        const spec = path.basename(test.file ?? '', '.spec.ts');
        const folder = path.join(VIDEO_DIR, SPEC_ORDER[spec] ?? spec);
        fs.mkdirSync(folder, { recursive: true });

        testCounter += 1;
        const prefix = String(testCounter).padStart(2, '0');
        const status = passed ? '' : '-BASARISIZ';
        fs.writeFileSync(path.join(folder, `${prefix}-${safeName(test.title)}${status}.mp4`), video, 'base64');
    },
};
