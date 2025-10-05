# Using generics in Vue components
This sample project shows how to use generics in Vue3 components.

## src/components/List.vue

Implements a table. Its items are bound to the the component using the property items,
which is declared as a generic array.

## Items typ definition

Recipe.ts and WebSite.ts are deining the types for the items array in RecipePage.vue and WebSitePage.vue.
The idea is to minimize the code duplication moving common code to the List.vue component.

To configure some aspects of the component, we are using the config prop.

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```
