# 🧪 Testing & Quality Assurance

## Configuración de Testing

### Instalación

Los paquetes de testing ya están instalados:
```bash
npm install --save-dev vitest @vitest/ui @testing-library/react @testing-library/jest-dom jsdom
```

### Archivos de Configuración

**vitest.config.js**
```javascript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,
  },
});
```

---

## Ejecutar Tests

### Comandos Disponibles

```bash
# Tests en modo watch
npm test

# UI interactivo
npm run test:ui

# Cobertura de código
npm run test:coverage

# Tests una sola vez
npm test -- run
```

---

## Estructura de Tests

### Organización de Archivos

```
src/
├── components/
│   ├── Layout.jsx
│   ├── Layout.test.jsx           # Test del componente
│   └── ...
├── services/
│   ├── api.js
│   ├── api.test.js               # Test del servicio
│   └── ...
├── hooks/
│   ├── useCustom.js
│   ├── useCustom.test.js         # Test del hook
│   └── ...
└── test/
    ├── setup.js                  # Setup global
    └── mocks.js                  # Mocks globales
```

---

## Escribir Tests

### Ejemplo Básico

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('MiComponente', () => {
  it('debería renderizar correctamente', () => {
    render(<MiComponente />);
    expect(screen.getByText('Hola')).toBeInTheDocument();
  });

  it('debería responder a clicks', async () => {
    const user = userEvent.setup();
    render(<MiComponente />);
    
    await user.click(screen.getByRole('button'));
    expect(screen.getByText('Clickeado!')).toBeInTheDocument();
  });
});
```

### Ejemplo con Hooks

```javascript
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCachedData } from '../hooks/useCustom';

describe('useCachedData', () => {
  it('debería cachear datos correctamente', async () => {
    const mockFetch = vi.fn(async () => ({ data: 'test' }));
    
    const { result } = renderHook(() => useCachedData(mockFetch));
    
    await waitFor(() => {
      expect(result.current.data).toEqual({ data: 'test' });
    });
  });
});
```

### Ejemplo con API

```javascript
import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';

vi.mock('axios');

describe('API Service', () => {
  it('debería obtener clientes', async () => {
    axios.get.mockResolvedValue({
      data: [{ id: 1, nombre: 'Juan' }]
    });
    
    const result = await obtenerClientes();
    expect(result).toHaveLength(1);
    expect(result[0].nombre).toBe('Juan');
  });
});
```

---

## Assertions Útiles

### Comunes

```javascript
expect(value).toBe(expected);                    // Igualdad exacta
expect(value).toEqual(expected);                 // Igualdad profunda
expect(value).toMatch(/pattern/);                // Expresión regular
expect(array).toContain(item);                   // Contiene elemento
expect(array).toHaveLength(3);                   // Longitud
expect(value).toBeDefined();                     // Está definido
expect(value).toBeNull();                        // Es null
expect(value).toBeTruthy();                      // Es truthy
expect(value).toBeFalsy();                       // Es falsy
```

### DOM

```javascript
expect(element).toBeInTheDocument();             // Está en el DOM
expect(element).toBeVisible();                   // Es visible
expect(element).toBeDisabled();                  // Está deshabilitado
expect(element).toHaveTextContent('text');       // Tiene texto
expect(element).toHaveAttribute('attr', 'val');  // Tiene atributo
expect(element).toHaveClass('clase');            // Tiene clase
expect(element).toHaveStyle('color: red');       // Tiene estilo
```

### Async

```javascript
expect(promise).rejects.toThrow();               // Promise rechazada
expect(promise).resolves.toEqual(value);         // Promise resuelta
```

---

## Queries de React Testing Library

### getBy (lanza error si no encuentra)

```javascript
screen.getByRole('button', { name: /buscar/i });
screen.getByLabelText('Username');
screen.getByPlaceholderText('Enter name');
screen.getByText('Welcome');
screen.getByTestId('custom-element');
```

### queryBy (devuelve null si no encuentra)

```javascript
expect(screen.queryByText('error')).not.toBeInTheDocument();
```

### findBy (async, espera a que aparezca)

```javascript
const button = await screen.findByRole('button');
```

---

## Mocking

### Mock de funciones

```javascript
const mockFn = vi.fn();
mockFn('arg1', 'arg2');

expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
expect(mockFn).toHaveBeenCalledTimes(1);
```

### Mock de módulos

```javascript
vi.mock('../api', () => ({
  obtenerClientes: vi.fn(() => Promise.resolve([])),
}));

import { obtenerClientes } from '../api';
```

### Mock de timers

```javascript
it('debería ejecutarse después de delay', () => {
  vi.useFakeTimers();
  
  const callback = vi.fn();
  setTimeout(callback, 1000);
  
  vi.runAllTimers();
  expect(callback).toHaveBeenCalled();
});
```

---

## User Interactions

```javascript
import { userEvent } from '@testing-library/react';

const user = userEvent.setup();

await user.click(button);              // Click
await user.dblClick(button);           // Doble click
await user.hover(element);             // Hover
await user.unhover(element);           // Unhover
await user.type(input, 'texto');       // Escribir
await user.clear(input);               // Limpiar
await user.tab();                      // Tab
await user.keyboard('{Escape}');       // Tecla
```

---

## Cobertura de Código

```bash
npm run test:coverage
```

Genera reporte en `coverage/` con:
- Líneas cubiertas
- Branches cubiertas
- Funciones cubiertas
- Declaraciones cubiertas

**Objetivo:** >80% de cobertura

---

## Best Practices

### 1. Prueba el Comportamiento, No la Implementación

```javascript
// ❌ MAL - Depende de la implementación interna
expect(component.state.visible).toBe(true);

// ✅ BIEN - Prueba el comportamiento
expect(screen.getByText('Contenido')).toBeInTheDocument();
```

### 2. Usa Queries En Este Orden

1. `getByRole` - La más accesible
2. `getByLabelText` - Para formularios
3. `getByPlaceholderText` - Como último recurso
4. `getByTestId` - Último recurso

### 3. Evita Detalles de Implementación

```javascript
// ❌ MAL
fireEvent.click(screen.getByRole('button'));

// ✅ BIEN
const user = userEvent.setup();
await user.click(screen.getByRole('button'));
```

### 4. Tests Independientes

```javascript
describe('MiComponente', () => {
  // Cada test debe ser independiente
  // No confíes en el orden de ejecución
  
  it('prueba A', () => { /* ... */ });
  it('prueba B', () => { /* ... */ });
});
```

---

## Tests Existentes

### 1. Layout.test.jsx

```bash
npm test -- Layout.test
```

Prueba:
- Renderiza correctamente
- Muestra elementos de navegación
- Renderiza contenido hijo

### 2. api.test.js

```bash
npm test -- api.test
```

Prueba:
- Obtener clientes
- Obtener cotizaciones
- Crear cliente
- Crear cotización

---

## Ejecutar Tests en CI/CD

### GitHub Actions

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test -- run
      - run: npm run test:coverage
```

---

## Recursos

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
- [User Event](https://testing-library.com/user-event)

---

**Versión:** 1.0.0
**Última actualización:** Enero 2026
