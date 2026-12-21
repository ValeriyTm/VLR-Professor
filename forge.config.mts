import type { ForgeConfig } from '@electron-forge/shared-types';
import { MakerZIP } from '@electron-forge/maker-zip';
import { MakerNsis } from 'electron-forge-maker-nsis';
import { VitePlugin } from '@electron-forge/plugin-vite';
import { FusesPlugin } from '@electron-forge/plugin-fuses';
import { FuseV1Options, FuseVersion } from '@electron/fuses';

const config: ForgeConfig = {
  packagerConfig: {
    name: 'VLR Professor',
    icon: 'build/icon.ico',
    asar: { unpack: '**/*.node' },
    // VitePlugin по умолчанию игнорирует всё, кроме /.vite; переопределяем,
    // чтобы включить ещё и better-sqlite3 — единственную runtime-зависимость
    // вне vite-бандла (external в vite.main.config.mts). Директорию
    // /node_modules нужно разрешить явно, иначе фильтр отсекает её целиком.
    // Из пакета берём только runtime-файлы: lib/, package.json и prebuild
    // под целевую платформу (win32-x64) — без исходников, deps и obj-файлов.
    ignore: (file) => {
      if (!file) return false;
      if (file.startsWith('/.vite') || file === '/node_modules') return false;
      const BS3 = '/node_modules/better-sqlite3';
      if (file !== BS3 && !file.startsWith(BS3 + '/')) return true;
      const rest = file.slice(BS3.length + 1);
      const top = rest.split('/')[0];
      if (['build', 'deps', 'src', 'binding.gyp', 'README.md'].includes(top)) {
        return true;
      }
      if (top === 'prebuilds') {
        return !(rest === 'prebuilds' || rest === 'prebuilds/win32-x64.node');
      }
      return false;
    },
  },
  rebuildConfig: {},
  makers: [
    new MakerNsis({
      oneClick: false,
      perMachine: false,
      allowToChangeInstallationDirectory: true,
      createDesktopShortcut: false,
      createStartMenuShortcut: true,
      runAfterFinish: true,
      artifactName: '${productName}-${version} Setup.${ext}',
      include: 'build/installer.nsh',
      // Двуязычный установщик: MUI-страницы выбирают язык по локали Windows;
      // пользовательские страницы — через VLR_DetectLang в installer.nsh.
      installerLanguages: ['ru_RU', 'en_US'],
      installerIcon: 'build/icon.ico',
      uninstallerIcon: 'build/icon.ico',
      installerSidebar: 'build/installerSidebar.bmp',
      uninstallerSidebar: 'build/uninstallerSidebar.bmp',
      installerHeader: 'build/installerHeader.bmp',
    }),
    new MakerZIP({}, ['win32']),
  ],
  plugins: [
    new VitePlugin({
      build: [
        {
          entry: 'src/main/main.ts',
          config: 'vite.main.config.mts',
          target: 'main',
        },
        {
          entry: 'src/preload/preload.ts',
          config: 'vite.preload.config.mts',
          target: 'preload',
        },
      ],
      renderer: [
        {
          name: 'main_window',
          config: 'vite.renderer.config.mts',
        },
      ],
    }),
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
