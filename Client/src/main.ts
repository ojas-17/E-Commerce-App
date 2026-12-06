import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { RUNTIME_CONFIG, RuntimeConfig } from './app/runtime-config';

async function loadRuntimeConfig(): Promise<RuntimeConfig> {
  const response = await fetch(new URL('config.json', document.baseURI), { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Failed to load runtime config: ${response.status} ${response.statusText}`);
  }

  const config: unknown = await response.json();
  if (
    typeof config !== 'object' ||
    config === null ||
    !('apiBaseUrl' in config) ||
    typeof config.apiBaseUrl !== 'string' ||
    config.apiBaseUrl.trim() === ''
  ) {
    throw new Error('Runtime config must contain a non-empty apiBaseUrl.');
  }

  const apiBaseUrl = config.apiBaseUrl.trim().replace(/\/+$/, '');
  const parsedUrl = new URL(apiBaseUrl);
  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error('Runtime config apiBaseUrl must use HTTP or HTTPS.');
  }

  return { apiBaseUrl };
}

async function bootstrap(): Promise<void> {
  const runtimeConfig = await loadRuntimeConfig();
  await bootstrapApplication(AppComponent, {
    ...appConfig,
    providers: [
      ...appConfig.providers,
      { provide: RUNTIME_CONFIG, useValue: runtimeConfig }
    ]
  });
}

bootstrap().catch((error: unknown) => {
  console.error('Application startup failed:', error);
});
