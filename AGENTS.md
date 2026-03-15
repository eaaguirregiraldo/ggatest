# Estándares de Codificación - React & TypeScript

## Reglas de TypeScript y Tipado
* **REJECT if** se utiliza `any` en cualquier archivo `.ts` o `.tsx` [3], [1].
* **REQUIRE** que todas las `props` de los componentes tengan una interfaz o tipo explícito [1].
* **REJECT if** se utiliza `var`; usa siempre `const` para variables que no se reasignan y `let` solo si es estrictamente necesario [3].
* **REQUIRE** nombres descriptivos y semánticos para todas las funciones y variables [1].

## Componentes y Hooks de React
* **REQUIRE** que todos los componentes sean **Functional Components** utilizando la convención de nombres **PascalCase**.
* **REJECT if** se detecta el uso de **Class Components**.
* **PREFER** el uso de funciones de flecha (`arrow functions`) para definir componentes.
* **REQUIRE** que los Hooks se utilicen siguiendo las reglas oficiales (al nivel superior y con el prefijo `use`).
* **REQUIRE** que `useEffect` incluya siempre un array de dependencias completo.

## Limpieza y Calidad de Código
* **REJECT if** existen `console.log`, `console.error` o comentarios de código muerto (`TODO` no asociados a tickets) [4].
* **REJECT if** se detectan estilos en línea (`inline styles`) complejos; prefiere el uso de módulos CSS o clases de utilidad.
* **PREFER** la desestructuración de objetos y arreglos para mejorar la legibilidad.

## Seguridad y Rendimiento
* **REJECT if** se encuentran claves de API, secretos o información sensible hardcodeada en el código [3].
* **PREFER** el uso de `useMemo` o `useCallback` únicamente para cálculos costosos o para mantener la estabilidad de referencias en dependencias de hooks.