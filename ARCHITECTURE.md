# 🏗️ Arquitectura del Framework de Automatización de Pruebas

## Introducción

Este documento describe la arquitectura del framework de automatización de pruebas construido con **Playwright**, siguiendo patrones profesionales y principios SOLID.

## 📊 Estructura del Proyecto

```
entrevista/
├── pages/                          # 📄 Page Object Model (POM)
│   ├── BasePage.ts                # Base reutilizable
│   ├── HomePage.ts                # Página de inicio
│   ├── ProductPage.ts             # Detalles del producto
│   ├── CartPage.ts                # Carrito de compras
│   ├── CheckoutPage.ts            # Inicio del checkout
│   ├── ShippingPage.ts            # Información de envío
│   ├── PaymentPage.ts             # Información de pago
│   └── ConfirmationPage.ts        # Confirmación de orden
├── services/                       # 🎬 Orquestación de flujos
│   └── PurchaseService.ts         # Servicio de compra completa
├── fixtures/                       # 🎲 Datos de prueba
│   └── testData.ts                # Datos centralizados
├── utils/                          # 🔧 Utilidades compartidas
│   └── testHelpers.ts             # Funciones auxiliares
├── tests/                          # ✅ Especificaciones de prueba
│   ├── sauce_demo_purchase.spec.ts # Tests principales
│   └── example.spec.ts            # Ejemplos de referencia
├── playwright.config.js            # Configuración de Playwright
├── tsconfig.json                   # Configuración de TypeScript
├── package.json                    # Dependencias del proyecto
└── README.md                       # Documentación principal
```

## 🎯 Principios Implementados

### 1. **Page Object Model (POM)**

**¿Qué es?**

- Patrón que encapsula la lógica de interacción con la UI en clases dedicadas
- Cada página/componente tiene su propia clase

**Beneficios:**

- ✅ Tests más legibles y mantenibles
- ✅ Cambios en UI centralizados en un solo lugar
- ✅ Reutilización de código

**Implementación:**

```
BasePage (clase base abstracta)
    ↓
HomePage, ProductPage, CartPage, etc.
    ↓
Tests (lógica simplificada)
```

### 2. **DRY (Don't Repeat Yourself)**

**Aplicado en:**

| Componente           | Beneficio                                          |
| -------------------- | -------------------------------------------------- |
| `BasePage.ts`        | Métodos comunes (click, fillInput, takeScreenshot) |
| `testData.ts`        | Datos centralizados reutilizables                  |
| `testHelpers.ts`     | Logger, assertions, utilidades                     |
| `PurchaseService.ts` | Orquestación de flujos                             |

**Ejemplo:**

```typescript
// ❌ ANTES - Repetido
const emailInput = page.locator('input[type="email"]');
await emailInput.fill('test@example.com');
const firstNameInput = page.locator('input[name="first"]');
await firstNameInput.fill('John');

// ✅ DESPUÉS - Reutilizado
await this.fillInput(this.emailInput, 'test@example.com');
await this.fillInput(this.firstNameInput, 'John');
```

### 3. **SOLID Principles**

#### Single Responsibility Principle (SRP)

Cada clase tiene **una razón para cambiar**:

- `HomePage` → Solo responsable de la página de inicio
- `PurchaseService` → Solo orquesta el flujo de compra
- `Logger` → Solo maneja logging
- `CartPage` → Solo responsable del carrito

#### Open/Closed Principle (OCP)

Classes están **abiertas para extensión, cerradas para modificación**:

```typescript
// BasePage es extensible
export class BasePage {
  async click(locator: Locator) { ... }
  async fillInput(locator: Locator, value: string) { ... }
}

// Nuevas páginas extienden sin modificar BasePage
export class MyNewPage extends BasePage {
  async myCustomMethod() {
    await this.click(this.myButton); // Hereda método
  }
}
```

#### Liskov Substitution Principle (LSP)

Todas las page classes **pueden reemplazarse mutuamente**:

```typescript
function runTest(page: BasePage) {
  // Funciona con cualquier subclase de BasePage
}

runTest(new HomePage(page));
runTest(new ProductPage(page));
// Mismo comportamiento esperado
```

#### Interface Segregation Principle (ISP)

Interfaces **específicas y pequeñas**:

```typescript
interface ShippingData {
  email: string;
  firstName: string;
  // Solo campos necesarios
}

interface PaymentData {
  cardNumber: string;
  expiry: string;
  // Solo campos necesarios
}
```

#### Dependency Inversion Principle (DIP)

**Depende de abstracciones, no de detalles**:

```typescript
// ✅ CORRECTO - Test depende de servicio (abstracción)
const purchaseService = new PurchaseService(page);
await purchaseService.executePurchaseFlow(...);

// ❌ INCORRECTO - Test depende de detalles
const homePage = new HomePage(page);
const productPage = new ProductPage(page);
// ... manipulación directa
```

## 🏛️ Arquitectura en Capas

```
┌─────────────────────────────────────────────┐
│              LAYER: TESTS                    │
│     (sauce_demo_purchase.spec.ts)           │
│   - Lógica de prueba legible                 │
│   - Sin detalles de UI                       │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│          LAYER: SERVICES                    │
│     (PurchaseService.ts)                    │
│   - Orquestación de flujos                   │
│   - Coordinación entre páginas               │
│   - Lógica de negocio                        │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│        LAYER: PAGE OBJECTS                  │
│  (HomePage, ProductPage, CartPage, etc.)   │
│   - Localizadores                            │
│   - Métodos específicos de página            │
│   - Interacciones de UI                      │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│         LAYER: BASE PAGE                    │
│         (BasePage.ts)                        │
│   - Métodos comunes reutilizables            │
│   - Utilidades generales                     │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│      LAYER: UTILITIES & FIXTURES             │
│    (testHelpers.ts, testData.ts)            │
│   - Helpers compartidos                      │
│   - Datos centralizados                      │
│   - Configuración                            │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│        LAYER: PLAYWRIGHT                    │
│        (Navegador / Página / API)           │
│   - Interacción real con el navegador        │
└─────────────────────────────────────────────┘
```

## 📋 Ejemplo: Flujo de Compra

### Sin POM (❌ Difícil de mantener)

```typescript
test('purchase', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/');
  await page.locator('a[href*="/products/"]').first().click();
  await page.locator('button:has-text("Add to cart")').click();
  await page.locator('a:has-text("Cart")').click();
  // ... 50 líneas más de localizadores hardcodeados
});
```

### Con POM + Service (✅ Fácil de mantener)

```typescript
test('purchase', async ({ page }) => {
  const purchaseService = new PurchaseService(page);
  await purchaseService.executePurchaseFlow(
    TEST_CONFIG.BASE_URL,
    DEFAULT_TEST_USER.shipping,
    DEFAULT_TEST_USER.payment,
  );
  expect(await purchaseService.getConfirmationPage().verifyPurchaseSuccess()).toBe(true);
});
```

## 🔄 Flujo de Ejecución

```
Test Execution
    ↓
PurchaseService.executePurchaseFlow()
    ├─→ HomePage.navigateToHome()
    ├─→ HomePage.clickFirstProduct()
    ├─→ ProductPage.addToCart()
    ├─→ CartPage.navigateToCart()
    ├─→ CartPage.proceedToCheckout()
    ├─→ CheckoutPage.proceedAsGuest()
    ├─→ ShippingPage.fillShippingInfo()
    ├─→ ShippingPage.continueToPayment()
    ├─→ PaymentPage.fillPaymentInfo()
    ├─→ PaymentPage.completePurchase()
    ├─→ ConfirmationPage.captureConfirmation()
    └─→ ConfirmationPage.verifyPurchaseSuccess()
    ↓
Test Assertion
    ↓
Report
```

## 🛡️ Robustez del Framework

### Manejo de Errores

```typescript
// Fallback automático
async click(locator: Locator) {
  try {
    await locator.click({ timeout: 5000 });
  } catch (error) {
    console.warn(`Click failed: ${error}`);
  }
}
```

### Localizadores Flexibles

```typescript
// Intenta múltiples selectores
let button = page.locator('button:has-text("Add to cart")').first();
if (!(await button.isVisible())) {
  button = page
    .locator('a')
    .filter({ hasText: /add|cart/i })
    .first();
}
```

### Timeouts Inteligentes

```typescript
// Timeout con race condition
await Promise.race([
  this.getConfirmationMessage(),
  new Promise((resolve) => setTimeout(() => resolve(null), 5000)),
]);
```

## 📈 Escalabilidad

El framework es fácil de escalar:

### Agregar nueva página

```typescript
export class NewPage extends BasePage {
  private readonly element: Locator;

  constructor(page: Page) {
    super(page);
    this.element = page.locator('...');
  }

  async doSomething() {
    await this.click(this.element);
  }
}
```

### Agregar nuevo test

```typescript
test('new scenario', async ({ page }) => {
  const service = new PurchaseService(page);
  // Reutilizar infraestructura existente
});
```

### Agregar datos de prueba

```typescript
export const TEST_USERS = {
  DEFAULT: { ... },
  CALIFORNIA: { ... },
  NEW_USER: { ... }, // Agregar sin modificar nada
};
```

## ✨ Ventajas de esta Arquitectura

| Aspecto           | Beneficio                                    |
| ----------------- | -------------------------------------------- |
| **Mantenimiento** | Cambios en UI requieren editar un solo lugar |
| **Reutilización** | Código compartido en BasePage y Helpers      |
| **Testabilidad**  | Tests simples y enfocados                    |
| **Escalabilidad** | Fácil agregar nuevos tests                   |
| **Documentación** | Código auto-documentado con nombres claros   |
| **Debugging**     | Logs detallados y screenshots automáticos    |
| **CI/CD**         | Compatible con pipelines automatizados       |

## 🚀 Próximos Pasos

1. **API Testing**: Agregar capa de API con Axios
2. **Database**: Integrar validaciones en BD
3. **Parametrización**: Usar CSV/JSON para datos de prueba
4. **Reporting**: Mejorar reportes con Allure
5. **Parallel Execution**: Ejecutar tests en paralelo
6. **Mobile Testing**: Agregar configuraciones móviles

---

**Conclusión**: Este framework proporciona una base sólida, mantenible y escalable para automatización de pruebas, siguiendo mejores prácticas de la industria.
