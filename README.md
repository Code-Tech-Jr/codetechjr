# Code Tech Jr

Site institucional da **Code Tech Jr**, empresa júnior de Computação da UNESP Bauru. A página apresenta a empresa, seus serviços, diferenciais, diretoria e canais de contato, com formulário integrado ao EmailJS.

## Sobre o projeto

O site foi desenvolvido como uma landing page responsiva para fortalecer a presença digital da Code Tech Jr e facilitar o primeiro contato com clientes interessados em soluções tecnológicas.

Principais seções:

- **Início:** chamada principal e atalhos para serviços e contato.
- **Sobre nós:** apresentação da empresa júnior e sua ligação com a UNESP Bauru.
- **Serviços:** consultoria, desenvolvimento web, sistemas e prototipagem/modelagem.
- **Diferenciais:** qualidade, aprendizado contínuo e custo-benefício.
- **Fale conosco:** informações de contato e formulário com validação.
- **Diretoria:** apresentação dos membros da gestão.

## Tecnologias

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Motion](https://motion.dev/) para animações
- [React Hook Form](https://react-hook-form.com/) e [Zod](https://zod.dev/) para validação do formulário
- [EmailJS](https://www.emailjs.com/) para envio de mensagens
- [Lucide React](https://lucide.dev/) para ícones

## Pré-requisitos

Antes de começar, tenha instalado:

- Node.js em versão compatível com Next.js 16
- npm

O projeto usa `package-lock.json`, então os comandos abaixo consideram npm.

## Como rodar localmente

Clone o repositório e instale as dependências:

```bash
npm install
```

Crie um arquivo `.env.local` na raiz do projeto com as variáveis necessárias:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_EMAILJS_SERVICE_ID=seu_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=seu_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=sua_public_key
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## Scripts disponíveis

```bash
npm run dev
```

Inicia o ambiente de desenvolvimento.

```bash
npm run build
```

Gera a versão de produção.

```bash
npm run start
```

Executa a aplicação após o build.

```bash
npm run lint
```

Executa a verificação de lint com ESLint.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Não | URL base usada nos metadados do site. Se não for definida, usa `https://codetechjr.com.br`. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Sim | ID do serviço configurado no EmailJS. |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Sim | ID do template de e-mail configurado no EmailJS. |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Sim | Chave pública do EmailJS usada no envio pelo navegador. |

## Estrutura do projeto

```text
src/
  app/
    globals.css        # Estilos globais e tema do Tailwind
    layout.tsx         # Layout raiz, fontes e metadados
    page.tsx           # Composição das seções da landing page
  components/
    common/            # Componentes compartilhados
    forms/             # Formulário de contato
    layout/            # Header, navbar e footer
    sections/          # Seções principais do site
    ui/                # Componentes visuais reutilizáveis
  hooks/               # Hooks de responsividade e scroll
  lib/                 # Utilitários
public/                # Imagens, logos, ícones e assets estáticos
```

## Formulário de contato

O formulário valida os campos com Zod e React Hook Form antes do envio. Ele também inclui:

- campo honeypot para reduzir envios automatizados;
- cooldown local de 60 segundos entre envios;
- mensagens de sucesso, erro e espera;
- envio via EmailJS usando variáveis públicas do Next.js.

## Deploy

Para publicar, configure as mesmas variáveis de ambiente na plataforma de hospedagem e rode o build:

```bash
npm run build
```

O projeto é compatível com plataformas que suportam Next.js, como Vercel, Netlify ou servidores Node.js.

## Contato

- E-mail: contato.codetechjr@gmail.com
- Instagram: [@codetech.jr](https://www.instagram.com/codetech.jr?igsh=MWtzN3RmNGtvbXdkMQ==)
- Endereço: Av. Eng. Luís Edmundo Carrijo Coube, 2085 - Bauru, SP
