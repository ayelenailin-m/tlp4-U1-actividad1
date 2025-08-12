## Programación Orientada a Objetos - TLP 4

- ¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con `prototype` y usar `class`?
- ¿Cuáles son las ventajas de usar `getters` y `setters`?
- ¿Qué problemas pueden surgir al modificar prototipos nativos como `String`?
- Teniendo en cuenta un objeto `personPrototype` que contiene un método `greet`, ¿qué diferencias encontrás entre asignar ese método directamente al `prototype` de una función constructora o usar `Object.assign`?

---

## Conclusiones del trabajo

### Funciones constructoras con `prototype` y `class`

- `class` es una sintaxis más moderna y legible, pero usa `prototype` internamente igual.
- `class` permite usar get y set, campos privados (`#`), y herencia con extends de forma más clara.
- Desventaja: si trabajás con código muy viejo puede que no tenga soporte para `class` aunque hoy casi todos los navegadores lo soportan.

### Getters y setters

- Son métodos que se comportan como propiedades.
- Permite controlar el acceso a datos internos, por ejemplo a propiedades privadas.
- Se pueden aplicar validaciones automáticas al leer o modificar valores.
- Mejoran la seguridad y evitan errores, como asignar valores negativos a un saldo.

### Modificar prototipos nativos

- Puede romper código existente o de librerías si se redefine métodos que ya usan.
- Es difícil de mantener y puede generar comportamientos inesperados.
- Se recomienda no modificar prototipos nativos en producción, solo para aprender o experimentar. Es una mala practica en el mundo real.

### Diferencia entre usar `Object.assign` y asignar directamente al `prototype`

- `Object.assign(Person.prototype, objeto)` copia varios métodos y propiedades de `objeto` al `prototype` de `Person`.
- `Person.prototype.greet = ...` asigna un solo y especifico método al `prototype` de `Person`.
- Ambas formas son válidas. Usar `Object.assign` es más ordenado y útil si tenés ya un paquete de métodos definidos juntos.

---
