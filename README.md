# Test Automation Framework - Sauce Demo

Framework robusto de automatización de pruebas basado en **Playwright**, siguiendo mejores prácticas y principios SOLID.

## 📋 Arquitectura del Proyecto

```
├── pages/                          # Page Object Model (POM)
│   ├── BasePage.ts                # Base class con métodos comunes
│   ├── HomePage.ts                # Página de inicio
│   ├── ProductPage.ts             # Página de producto
│   ├── CartPage.ts                # Página de carrito
│   ├── CheckoutPage.ts            # Página de checkout
│   ├── ShippingPage.ts            # Página de información de envío
│   ├── PaymentPage.ts             # Página de pago
│   └── ConfirmationPage.ts        # Página de confirmación
├── services/                       # Business Logic Layer
│   └── PurchaseService.ts         # Orquestación del flujo de compra
├── fixtures/                       # Test Data & Configuration
│   └── testData.ts                # Datos de prueba centralizados
├── utils/                          # Utilities & Helpers
│   └── testHelpers.ts             # Funciones auxiliares
├── tests/                          # Test Specs
│   └── sauce_demo_purchase.spec.ts # Tests limpios y mantenibles
└── playwright.config.js            # Configuración de Playwright
```

## ✨ Principios Implementados

### 🎯 Page Object Model (POM)

- **Objetivo**: Separar la lógica de interfaz de usuario de la lógica de prueba
- **Beneficio**: Tests más limpios, mantenimiento más fácil, reutilización de código
- Cada página tiene su propia clase con localizadores y métodos específicos

### 📦 DRY (Don't Repeat Yourself)

- **Ubicación**: `BasePage.ts` - Métodos comunes reutilizables
- **Ubicación**: `fixtures/testData.ts` - Datos centralizados
- **Ubicación**: `utils/testHelpers.ts` - Utilidades compartidas
- Evita duplicación de código entre tests

### 🏗️ SOLID Principles

#### Single Responsibility Principle

- Cada clase tiene una responsabilidad única:
  - `BasePage`: Métodos comunes para todas las páginas
  - `HomePage`: Lógica específica de la página de inicio
  - `PurchaseService`: Orquestación del flujo de compra
  - `Logger`, `WaitHelper`: Responsabilidades específicas

#### Open/Closed Principle

- Classes están abiertas para extensión, cerradas para modificación
- `BasePage` proporciona métodos extensibles
- Nuevas páginas heredan de `BasePage` sin modificarlo

#### Liskov Substitution Principle

- Todas las page classes heredan de `BasePage`
- Pueden ser usadas intercambiablemente en el código

#### Interface Segregation Principle

- Interfaces específicas para datos:
  - `ShippingData`
  - `PaymentData`
  - `TestUser`

#### Dependency Inversion Principle

- Tests dependen de abstracciones (`PurchaseService`) no de detalles
- `PurchaseService` orquesta las page objects

## 🚀 Cómo Usar el Framework

### Ejecutar tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar test específico
npm test tests/sauce_demo_purchase.spec.ts

# Ejecutar en modo headless
npx playwright test

# Ejecutar en modo headed (ver navegador)
npx playwright test --headed

# Ejecutar test específico en navegador
npx playwright test tests/sauce_demo_purchase.spec.ts --headed
```

### Ver reporte HTML

```bash
npx playwright show-report
```

## 📝 Crear Nuevos Tests

### Patrón 1: Usando el PurchaseService (Recomendado para flujos completos)

```typescript
import { test, expect } from '@playwright/test';
import { PurchaseService } from '../services/PurchaseService';
import { DEFAULT_TEST_USER, TEST_CONFIG } from '../fixtures/testData';

test('My purchase test', async ({ page }) => {
  const purchaseService = new PurchaseService(page);

  await purchaseService.executePurchaseFlow(
    TEST_CONFIG.BASE_URL,
    DEFAULT_TEST_USER.shipping,
    DEFAULT_TEST_USER.payment,
  );

  const confirmationPage = purchaseService.getConfirmationPage();
  const isSuccessful = await confirmationPage.verifyPurchaseSuccess();
  expect(isSuccessful).toBe(true);
});
```

### Patrón 2: Usando Page Objects individuales (Para tests específicos)

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TEST_CONFIG } from '../fixtures/testData';

test('My home page test', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  const productCount = await homePage.getProductCount();

  expect(productCount).toBeGreaterThan(0);
});
```

### Patrón 3: Usando Helpers y Utilities

```typescript
import { Logger, AssertionHelper, DataHelper } from '../utils/testHelpers';

Logger.step('My test step');
Logger.success('Test passed');

AssertionHelper.assertNotEmpty(value, 'Value is not empty');
AssertionHelper.assertUrlContains(url, 'expected', 'URL correct');

const randomEmail = DataHelper.generateRandomEmail();
```

## 🔧 Personalizar Datos de Prueba

### Opción 1: Usar datos por defecto

```typescript
import { DEFAULT_TEST_USER } from '../fixtures/testData';

const purchaseService = new PurchaseService(page);
await purchaseService.executePurchaseFlow(
  TEST_CONFIG.BASE_URL,
  DEFAULT_TEST_USER.shipping,
  DEFAULT_TEST_USER.payment,
);
```

### Opción 2: Usar datos alternativos

```typescript
import { TEST_USERS } from '../fixtures/testData';

await purchaseService.executePurchaseFlow(
  TEST_CONFIG.BASE_URL,
  TEST_USERS.CALIFORNIA.shipping,
  TEST_USERS.CALIFORNIA.payment,
);
```

### Opción 3: Datos personalizados

```typescript
const customShippingData = {
  email: 'custom@example.com',
  firstName: 'Custom',
  lastName: 'User',
  address: '999 Custom Ave',
  city: 'Custom City',
  state: 'CS',
  zip: '99999',
};

await purchaseService.executePurchaseFlow(
  TEST_CONFIG.BASE_URL,
  customShippingData,
  DEFAULT_TEST_USER.payment,
);
```

## 🎨 Estructura de un Page Object

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  // 1. Declarar localizadores como propiedades privadas
  private readonly myButton: Locator;
  private readonly myInput: Locator;

  constructor(page: Page) {
    super(page);
    // 2. Inicializar localizadores en el constructor
    this.myButton = page.locator('button[id="my-button"]');
    this.myInput = page.locator('input[name="my-input"]');
  }

  // 3. Métodos públicos para interactuar con la página
  async clickMyButton(): Promise<void> {
    console.log('Clicking my button');
    await this.click(this.myButton);
  }

  async fillMyInput(value: string): Promise<void> {
    console.log(`Filling input with: ${value}`);
    await this.fillInput(this.myInput, value);
  }

  // 4. Métodos de verificación
  async verifyMyPageLoaded(): Promise<boolean> {
    return await this.isElementVisible(this.myButton);
  }
}
```

## 📊 Mejores Prácticas

### ✅ DO

- ✅ Usar Page Objects para cada página
- ✅ Centralizar datos de prueba en `fixtures`
- ✅ Usar `Logger` para logging consistente
- ✅ Nombrar tests y métodos de forma descriptiva
- ✅ Reutilizar métodos de `BasePage`
- ✅ Usar `await` en operaciones asincrónicas

### ❌ DON'T

- ❌ No escribir localizadores en los tests directamente
- ❌ No duplicar código entre tests
- ❌ No usar `page.locator()` fuera de los Page Objects
- ❌ No hardcodear datos en los tests
- ❌ No omitir `await` en operaciones asincrónicas

## 🐛 Debugging

### Tomar screenshots

```typescript
const homePage = new HomePage(page);
await homePage.takeScreenshot('my-debug-screenshot');
```

### Ver logs

```typescript
import { Logger } from '../utils/testHelpers';

Logger.step('My step');
Logger.info('My info');
Logger.success('My success');
Logger.warning('My warning');
Logger.error('My error');
```

### Ver trace

```bash
npx playwright test --trace on
```

## 📦 Dependencias

- `@playwright/test`: ^1.57.0
- `playwright`: ^1.57.0

## 🎓 Recursos

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [DRY Principle](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself)

## 📄 Licencia

ISC

---

**Creado**: Enero 2026
**Versión**: 1.0.0
