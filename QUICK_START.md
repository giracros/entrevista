# 🎯 Guía Rápida de Inicio

## Instalación

```bash
# Navegar al proyecto
cd /Users/danielfuentes/Developer/entrevista

# Las dependencias ya están instaladas
# Si no, ejecutar:
npm install
```

## Ejecutar Tests

### Opción 1: Test de compra completa

```bash
npx playwright test tests/sauce_demo_purchase.spec.ts --project chromium
```

### Opción 2: Ver el navegador en acción

```bash
npx playwright test tests/sauce_demo_purchase.spec.ts --headed
```

### Opción 3: Run test específico

```bash
npx playwright test tests/sauce_demo_purchase.spec.ts -g "purchase without registration" --project chromium
```

### Opción 4: Ver reporte HTML

```bash
npx playwright show-report
```

## 📂 Archivos Clave

| Archivo                                                                | Propósito                              |
| ---------------------------------------------------------------------- | -------------------------------------- |
| [pages/BasePage.ts](pages/BasePage.ts)                                 | Clase base con métodos comunes         |
| [pages/HomePage.ts](pages/HomePage.ts)                                 | Page Object para página de inicio      |
| [pages/ProductPage.ts](pages/ProductPage.ts)                           | Page Object para detalles del producto |
| [pages/CartPage.ts](pages/CartPage.ts)                                 | Page Object para carrito               |
| [pages/CheckoutPage.ts](pages/CheckoutPage.ts)                         | Page Object para checkout              |
| [pages/ShippingPage.ts](pages/ShippingPage.ts)                         | Page Object para envío                 |
| [pages/PaymentPage.ts](pages/PaymentPage.ts)                           | Page Object para pagos                 |
| [pages/ConfirmationPage.ts](pages/ConfirmationPage.ts)                 | Page Object para confirmación          |
| [services/PurchaseService.ts](services/PurchaseService.ts)             | Orquestador del flujo de compra        |
| [fixtures/testData.ts](fixtures/testData.ts)                           | Datos de prueba centralizados          |
| [utils/testHelpers.ts](utils/testHelpers.ts)                           | Utilidades y helpers                   |
| [tests/sauce_demo_purchase.spec.ts](tests/sauce_demo_purchase.spec.ts) | Test principal                         |
| [tests/example.spec.ts](tests/example.spec.ts)                         | Ejemplos de uso                        |

## 🎓 Ejemplos de Uso

### Crear un test simple

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TEST_CONFIG } from '../fixtures/testData';

test('Count products', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigateToHome(TEST_CONFIG.BASE_URL);
  const count = await homePage.getProductCount();
  expect(count).toBeGreaterThan(0);
});
```

### Crear un test con flujo completo

```typescript
import { test, expect } from '@playwright/test';
import { PurchaseService } from '../services/PurchaseService';
import { DEFAULT_TEST_USER, TEST_CONFIG } from '../fixtures/testData';

test('Complete purchase', async ({ page }) => {
  const service = new PurchaseService(page);
  await service.executePurchaseFlow(
    TEST_CONFIG.BASE_URL,
    DEFAULT_TEST_USER.shipping,
    DEFAULT_TEST_USER.payment,
  );

  const isSuccessful = await service.getConfirmationPage().verifyPurchaseSuccess();
  expect(isSuccessful).toBe(true);
});
```

### Usar helpers

```typescript
import { Logger, AssertionHelper, DataHelper } from '../utils/testHelpers';

Logger.step('My test step');
Logger.success('Step completed');

const email = DataHelper.generateRandomEmail();
AssertionHelper.assertNotEmpty(email, 'Email generated');
```

## 📊 Estructura del Framework

```
┌─────────────────────────────────────────┐
│         TEST (Lógica simple)            │
├─────────────────────────────────────────┤
│    SERVICE (Orquestación de flujos)    │
├─────────────────────────────────────────┤
│  PAGE OBJECTS (Interacción con UI)    │
├─────────────────────────────────────────┤
│   BASE PAGE (Métodos comunes)         │
├─────────────────────────────────────────┤
│ HELPERS, DATA, CONFIG (Utilidades)   │
└─────────────────────────────────────────┘
```

## ✨ Características

✅ **Page Object Model** - Código mantenible
✅ **Service Layer** - Orquestación de flujos
✅ **DRY Principle** - Sin duplicación
✅ **SOLID Principles** - Arquitectura sólida
✅ **Error Handling** - Manejo robusto de errores
✅ **Logging** - Logs detallados
✅ **Screenshots** - Capturas automáticas
✅ **Test Data** - Datos centralizados
✅ **TypeScript** - Type safety
✅ **Documentación** - Código autodocumentado

## 🔧 Personalización

### Cambiar datos de prueba

```typescript
const customUser = {
  shipping: {
    email: 'custom@example.com',
    firstName: 'Custom',
    // ... resto de datos
  },
  payment: {
    cardNumber: '4242424242424242',
    // ... resto de datos
  },
};
```

### Usar usuario alternativo

```typescript
const purchaseService = new PurchaseService(page);
await purchaseService.executePurchaseFlow(
  TEST_CONFIG.BASE_URL,
  TEST_USERS.CALIFORNIA.shipping, // ← Usar usuario diferente
  TEST_USERS.CALIFORNIA.payment,
);
```

### Extender una página

```typescript
export class MyCustomPage extends BasePage {
  private readonly customElement: Locator;

  constructor(page: Page) {
    super(page);
    this.customElement = page.locator('...');
  }

  async myCustomMethod() {
    await this.click(this.customElement);
  }
}
```

## 📈 Próximos Pasos

1. Revisar [README.md](README.md) para documentación completa
2. Revisar [ARCHITECTURE.md](ARCHITECTURE.md) para detalles arquitectónicos
3. Estudiar [tests/example.spec.ts](tests/example.spec.ts) para más ejemplos
4. Crear tus propios tests reutilizando el framework

## 🚀 Tips de Productividad

```bash
# Ejecutar en paralelo (más rápido)
npx playwright test tests/sauce_demo_purchase.spec.ts --project chromium

# Debug de un test
npx playwright test tests/sauce_demo_purchase.spec.ts --debug

# Watch mode (re-ejecuta en cambios)
npx playwright test tests/sauce_demo_purchase.spec.ts --watch

# Generar trace para debugging
npx playwright test --trace on
```

## ❓ Troubleshooting

### Test lento

- Aumentar timeouts en `playwright.config.js`
- Validar conexión a internet
- Revisar logs para ver dónde se detiene

### Elemento no encontrado

- Revisar screenshots en `screenshots/` folder
- Revisar video en `test-results/` folder
- Actualizar localizadores en Page Objects

### Test falla de forma intermitente

- Aumentar `wait()` calls
- Usar `waitForLoadState('domcontentloaded')`
- Validar selectores con múltiples opciones

## 📞 Soporte

- Revisar logs en consola
- Ver screenshots generados
- Ver videos en test-results
- Leer documentación en README.md

---

**¡Listo para empezar!** 🚀
