# Rheactor Oxc Config

Em projetos que usam `@rheactor/rheactor-oxc-config`, crie estes dois arquivos na raiz. Se eles já
existirem, verifique se contêm ajustes específicos do projeto antes de alterá-los.

`oxlint.config.ts`

```ts
export { default } from "@rheactor/rheactor-oxc-config/oxlint";
```

`oxfmt.config.ts`

```ts
export { default } from "@rheactor/rheactor-oxc-config/oxfmt";
```

Esses arquivos são suficientes na maioria dos projetos. As configurações compartilhadas já definem
regras, opções de formatação e padrões de exclusão para dependências, caches e artefatos gerados.
Adicione configurações locais apenas para necessidades específicas do projeto. Nesse caso, parta da
configuração exportada pelo pacote e aplique somente os ajustes necessários.
