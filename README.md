# Portfólio — Pedro Henrique de Lima Arêas

Portfólio pessoal em uma única página, com React, TypeScript e Tailwind CSS.

## Como o projeto funciona

- **Uma única página (SPA)** com seções acessíveis pelo menu: Início, Sobre, Trajetória, Habilidades, Certificados, Projetos e Contato.
- **Navegação:** links âncora que fazem scroll suave até cada seção.
- **Tema:** modo claro/escuro (toggle no canto superior direito), com cores e variáveis CSS em `src/index.css`.
- **Hero:** foto de perfil (arquivo em `public/pedro-profile.png`; se não existir, aparecem as iniciais “PH”), texto com efeito de digitação e botões de contato/GitHub/currículo.
- **Sobre:** texto curto com opção “Ler história completa” que expande com efeito de digitação.
- **Trajetória:** timeline vertical com experiências profissionais (4C Digital e Leader Empresarial).
- **Habilidades:** duas partes:
  - **Tecnologias:** badges com ícone; ao clicar abre um modal com nome, categoria e descrição da tecnologia.
  - **Soft skills:** cards clicáveis que abrem modal com a descrição.
- **Certificados:** grid de cards com título, emissor, instrutor e link para o certificado.
- **Projetos:** grid de cards. O primeiro (Cafeteria Raízes) é o projeto em destaque: borda animada e leve aumento de escala no hover. Ao clicar em qualquer projeto abre um modal com imagem, descrição, tecnologias e links “Ver Projeto” e “Repositório”.
- **Contato:** e-mail e rodapé.

## Como rodar

```bash
cd Portifolio-Pessoal
npm install
npm run dev
```

Abre em `http://localhost:8080` (ou a porta indicada no terminal).

Build para produção:

```bash
npm run build
npm run preview
```

## Estrutura principal

- `src/pages/Index.tsx` — página única com todo o conteúdo (hero, sobre, trajetória, habilidades, certificados, projetos, contato) e dados (skills, projects, trajectory, certificates).
- `src/components/` — ThemeToggle, ScrollLink, TechModal, SoftSkillModal, ProjectModal e componentes de UI (Button, Card, Badge, etc.).
- `src/hooks/` — useTypewriter e useInViewTypewriter para efeitos de digitação.
- `src/assets/` — imagens dos projetos (cafeteria, game-deals, correios). Foto do Pedro: colocar em `public/pedro-profile.png` para aparecer no hero.

## Tecnologias

- **React** + **TypeScript** + **Vite**
- **Tailwind CSS** para estilos
- **shadcn/ui** (Radix) para componentes acessíveis
- **Lucide React** para ícones
