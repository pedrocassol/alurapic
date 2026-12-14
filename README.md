# Alurapic

Aplicação web de compartilhamento de fotos, desenvolvida com Angular. O projeto permite que usuários publiquem imagens, explorem galerias, interajam por meio de curtidas e comentários e gerenciem suas publicações.

O desenvolvimento tem como foco o aprendizado de Angular, TypeScript, RxJS, integração com APIs REST e construção de interfaces interativas.

## Funcionalidades

### Autenticação e usuários
- Cadastro de novos usuários.
- Login e logout.
- Autenticação utilizando JWT.
- Gerenciamento de sessão e envio de token nas requisições HTTP.
- Validação de formulários e verificação de disponibilidade de nome de usuário.

### Galeria de fotos
- Visualização das fotos de cada usuário.
- Pesquisa por descrição.
- Carregamento paginado de imagens.
- Visualização individual de cada publicação.

### Publicações e interações
- Upload de imagens com pré-visualização.
- Acompanhamento do progresso do upload.
- Adição de descrição às fotos.
- Controle de permissão para comentários.
- Curtidas e comentários nas publicações.
- Exclusão de fotos pelo proprietário.

### Interface
- Componentes reutilizáveis.
- Menu lateral de navegação.
- Alertas de sucesso e erro.
- Indicador de carregamento.
- Layout adaptável a diferentes tamanhos de tela.

## Tecnologias utilizadas

**Frontend**
- Angular 22
- TypeScript
- RxJS
- HTML5
- CSS3
- Bootstrap 4
- Font Awesome

**Recursos e ferramentas**
- Angular Router
- Reactive Forms
- Angular HttpClient
- HTTP Interceptors
- Route Guards e Resolvers
- JWT e jwt-decode

## Organização do projeto

O projeto utiliza uma estrutura baseada em componentes, serviços e recursos compartilhados:

```text
src/
└── app/
    ├── core/
    │   ├── auth/
    │   ├── header/
    │   ├── footer/
    │   ├── token/
    │   └── user/
    ├── errors/
    ├── home/
    ├── photo/
    │   ├── photo-details/
    │   ├── photo-form/
    │   └── photo-list/
    └── shared/
        ├── components/
        ├── directives/
        └── validators/
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- API do Alurapic em funcionamento

### Instalação

Clone o repositório:

```bash
git clone https://github.com/pedrocassol/alurapic.git
```

Acesse a pasta:

```bash
cd alurapic
```

Instale as dependências:

```bash
npm install
```

### Configuração da API

O frontend depende de uma API REST externa, que não está incluída neste repositório.

Para desenvolvimento local, configure o arquivo `src/environments/environment.development.ts` com o endereço da API:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
};
```

Certifique-se de que a API esteja em execução antes de iniciar a aplicação.

### Executar

```bash
npm start
```

Acesse no navegador:

```text
http://localhost:4200
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm test` | Executa os testes |

---

Desenvolvido como projeto de estudo para aprofundar conhecimentos em desenvolvimento frontend com Angular.
