# Meu Projeto CI/CD com GitHub Actions

Este repositório contém um projeto em Next.js desenvolvido com o objetivo de aplicar os conceitos de **Integração Contínua (CI)** e **Entrega Contínua (CD)** utilizando **GitHub Actions**.

## Deploy

A aplicação é publicada automaticamente no **GitHub Pages** sempre que há um push na branch `main`, por meio de um workflow de CD configurado no repositório.

🔗 Link do site publicado:  
https://arcano5.github.io/meu-projeto-ci/

## Integração Contínua (CI)

O pipeline de CI executa automaticamente as seguintes etapas a cada push ou pull request na branch `main`:

- Checkout do repositório
- Instalação das dependências
- Execução do ESLint
- Execução de testes (quando existentes)
- Build do projeto

Essas etapas garantem a validação do código antes do deploy.

## Entrega Contínua (CD)

O pipeline de CD é responsável por:

- Gerar a versão estática da aplicação (`next build` com exportação)
- Publicar automaticamente o resultado no GitHub Pages

O deploy ocorre apenas quando todas as etapas do CI são executadas com sucesso.

## Como executar o projeto localmente

Para rodar o projeto em ambiente local, siga os passos abaixo:

```bash
# Clone o repositório
git clone https://github.com/Arcano5/meu-projeto-ci.git

# Acesse o diretório do projeto
cd meu-projeto-ci

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
