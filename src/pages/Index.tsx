import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, ExternalLink, Code2, Download, Award, Users, Clock, Target, Lightbulb, Zap, Info, Server, Database, Layout, Palette, Box, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollLink } from "@/components/ScrollLink";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useEraseTypewriter } from "@/hooks/useEraseTypewriter";
import { useInViewTypewriter } from "@/hooks/useInViewTypewriter";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { TechModal } from "@/components/TechModal";
import { SoftSkillModal } from "@/components/SoftSkillModal";
import { ProjectModal } from "@/components/ProjectModal";
import { SectionReveal } from "@/components/SectionReveal";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import cafeteriaImg from "@/assets/cafeteria-project.png";
import gameDealsImg from "@/assets/game-deals-project.png";
import correiosImg from "@/assets/correios-project.png";

const Index = () => {
  const { t, i18n } = useTranslation();
  const isPt = i18n.language === "pt" || i18n.language?.startsWith("pt-");
  const [showIntro, setShowIntro] = useState(true);
  const [introExiting, setIntroExiting] = useState(false);
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [selectedTech, setSelectedTech] = useState<any>(null);
  const [selectedSoftSkill, setSelectedSoftSkill] = useState<any>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [featuredMouse, setFeaturedMouse] = useState<{ x: number; y: number } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!showIntro) return;
    const t1 = setTimeout(() => setIntroExiting(true), 2200);
    const t2 = setTimeout(() => setShowIntro(false), 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [showIntro]);
  
  const nameText = "Pedro Henrique";
  const subtitleText = t("hero.subtitle");
  
  const { displayedText: displayedName } = useEraseTypewriter({ text: nameText, typeSpeed: 80, eraseSpeed: 50, pauseAfterType: 2000, pauseAfterErase: 500, delay: 300 });
  const { displayedText: displayedSubtitle } = useTypewriter({ text: subtitleText, speed: 40, delay: nameText.length * 80 + 500 });
  
  const skills = [
    { name: "Node.js", category: "Runtime", description: "Ambiente de execução JavaScript no servidor. Utilizo Node.js para APIs, ferramentas de build e aplicações backend.", icon: Server },
    { name: "TypeScript", category: "Linguagem", description: "JavaScript com tipagem estática. Uso TypeScript para maior segurança de código, autocompletar e menos bugs em produção.", icon: Code2 },
    { name: "JavaScript", category: "Linguagem", description: "Linguagem base do ecossistema web. Domino ES6+ para criar lógicas e interações dinâmicas nas aplicações.", icon: Code2 },
    { name: "MongoDB", category: "Banco de Dados", description: "Banco de dados NoSQL orientado a documentos. Experiência em modelagem de dados e consultas com Mongoose.", icon: Database },
    { name: "MySQL", category: "Banco de Dados", description: "Banco de dados relacional. Utilizo para modelagem SQL, queries e integração com backends.", icon: Database },
    { name: "PostgreSQL", category: "Banco de Dados", description: "Banco relacional robusto para aplicações que exigem integridade e recursos avançados.", icon: Database },
    { name: "React", category: "Framework", description: "Biblioteca para interfaces de usuário. Crio componentes reutilizáveis e gerencio estado de forma eficiente.", icon: Layout },
    { name: "Next.js", category: "Framework", description: "Framework React com SSR e SSG. Uso para performance, SEO e rotas modernas.", icon: Box },
    { name: "Express.js", category: "Framework", description: "Framework minimalista para APIs e servidores Node.js. Uso para criar rotas e middlewares.", icon: Server },
    { name: "Sass", category: "CSS", description: "Pré-processador CSS com variáveis, aninhamento e mixins para estilos escaláveis.", icon: Palette },
    { name: "Styled Components", category: "CSS-in-JS", description: "Estilos escritos em JavaScript com escopo por componente e temas dinâmicos.", icon: Palette },
    { name: "Figma", category: "Design", description: "Ferramenta de design de interfaces. Uso para protótipos e handoff com desenvolvimento.", icon: Layout },
    { name: "Bootstrap", category: "Framework CSS", description: "Framework CSS com grid e componentes prontos para interfaces responsivas rápidas.", icon: Layout },
    { name: "Tailwind CSS", category: "Framework CSS", description: "Utility-first CSS para criar designs responsivos e consistentes com alta produtividade.", icon: Palette },
    { name: "HTML", category: "Marcação", description: "Estrutura semântica de páginas web. Aplico boas práticas para acessibilidade e SEO.", icon: Code2 },
    { name: "CSS", category: "Estilo", description: "Estilização web com Flexbox, Grid, animações e layout responsivo.", icon: Palette },
  ];

  const softSkills = [
    { name: "Pontualidade", icon: Clock, description: "Valorizo o tempo e compromissos. Sempre chego antes do horário combinado e entrego projetos dentro dos prazos estabelecidos." },
    { name: "Comprometimento", icon: Target, description: "Dedico-me totalmente aos projetos e objetivos da equipe. Vindo do futebol profissional, aprendi que comprometimento é fundamental." },
    { name: "Trabalho em Equipe", icon: Users, description: "Experiência em liderar e colaborar em times. Desenvolvi a habilidade de trabalhar harmoniosamente com diferentes perfis." },
    { name: "Fácil Aprendizado", icon: Lightbulb, description: "Capacidade comprovada de absorver novos conhecimentos rapidamente. Em um ano, migrei do futebol para desenvolvimento front-end." },
    { name: "Resolução de Problemas", icon: Zap, description: "Habilidade de analisar desafios e encontrar soluções criativas. Sei identificar obstáculos e traçar estratégias efetivas." },
    { name: "Adaptabilidade", icon: Award, description: "Capacidade de me ajustar rapidamente a novos ambientes e mudanças. Transições de carreira bem-sucedidas demonstram minha flexibilidade." },
    { name: "Criatividade", icon: Code2, description: "Busco constantemente maneiras inovadoras de resolver problemas e criar interfaces. Combino criatividade com conhecimento técnico." }
  ];

  const certificates = [
    {
      title: "Curso Web Frontend Fundamentos HTML CSS JS + de 10 Projetos",
      issuer: "Udemy",
      instructor: "Daniel Tapias Morales, Serliv Cursos",
      progress: "50%",
      link: "#"
    },
    {
      title: "Formação Inteligência Artificial: Do Zero ao Avançado 2025",
      issuer: "Udemy",
      instructor: "Andre Iacono",
      progress: "100%",
      link: "https://www.udemy.com/certificate/UC-b4de11fe-f227-46f1-ab28-9d7e812b5bde/"
    },
    {
      title: "POWER BI 2025: Power Bi Completo - Do Básico ao Avançado",
      issuer: "Udemy",
      instructor: "POWER BI: Power Bi Completo",
      progress: "100%",
      link: "https://www.udemy.com/certificate/UC-3111136d-f1fb-40b1-8d2d-2bd6746982a4/"
    },
    {
      title: "Java COMPLETO Programação Orientada a Objetos + Projetos",
      issuer: "Udemy",
      instructor: "Nelio Alves",
      progress: "Iniciar",
      link: "#"
    },
    {
      title: "Curso Web Moderno Completo com JavaScript + Projetos",
      issuer: "Udemy",
      instructor: "Cod3r Cursos",
      progress: "Concluído",
      link: "#"
    },
    {
      title: "Curso de JavaScript e TypeScript do básico ao avançado JS/TS",
      issuer: "Udemy",
      instructor: "Luiz Otávio Miranda",
      progress: "Concluído",
      link: "#"
    }
  ];

  const trajectory = [
    { company: "4C Digital", role: "Contact center", period: "Jan 2024 - Dez 2024", fullPeriod: "jan de 2024 - dez de 2024" },
    { company: "4C Digital", role: "Especialista em recuperação de crédito", period: "Dez 2024 - Mar 2025", fullPeriod: "dez de 2024 - mar de 2025" },
    { company: "Leader Empresarial", role: "Analista Comercial | Recuperação de Crédito | Eficiência & Estratégia", period: "Mar 2025 - Nov 2025 · 9 meses", fullPeriod: "mar de 2025 - nov de 2025 · 9 meses" },
    { company: "Leader Empresarial", role: "Desenvolvedor front-end", period: "Nov 2025 - o momento · 4 meses", fullPeriod: "nov de 2025 - o momento · 4 meses", current: true },
  ];

  const projects = [
    {
      title: "Cafeteria Raízes",
      description: "Landing page da cafeteria Café Raízes com tema acolhedor e fantasioso (floresta, cogumelos). Hero com ilustração, cardápio, promoções, história da marca, depoimentos e integração com WhatsApp para pedidos. Stack: React, TypeScript, HTML/CSS e design responsivo.",
      tech: ["React", "TypeScript", "HTML", "CSS", "Responsive Design"],
      image: cafeteriaImg,
      liveLink: "https://cafeteria-2-0-nvly.vercel.app/#hero",
      repoLink: "https://github.com/Pedrooareas06/CAFETERIA-2.0",
      featured: true,
    },
    {
      title: "Game Deals 2.0",
      description: "Dashboard de ofertas de jogos com estatísticas (Total Deals, desconto médio, menor preço), Featured Deals em carrossel, filtros por loja e desconto mínimo, e busca. Interface escura com cards de jogos e links para lojas. Consumo de API de deals.",
      tech: ["React", "TypeScript", "API REST", "Tailwind CSS"],
      image: gameDealsImg,
      liveLink: "https://game-deals-2-0.vercel.app/",
      repoLink: "https://github.com/Pedrooareas06/game-deals-2.0",
      featured: false,
    },
    {
      title: "Postal Service – UI Redesign (Correios)",
      description: "Redesign da interface de rastreamento de encomendas inspirado nos Correios. Página de rastreio com campo de código, estatísticas (encomendas/mês, cidades, taxa de entrega, suporte), seção de benefícios e CTA para criar conta. Layout limpo e moderno.",
      tech: ["React", "TypeScript", "Tailwind CSS", "UI/UX"],
      image: correiosImg,
      liveLink: "https://correios-projeto.vercel.app/",
      repoLink: "https://github.com/Pedrooareas06/Correios-projeto",
      featured: false,
    },
  ];

  const featuredProject = projects[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Intro overlay - animação só ao entrar no portfólio */}
      {showIntro && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-background ${
            introExiting ? "intro-overlay-exit" : "intro-overlay-enter"
          }`}
        >
          <h1 className="intro-script-font text-5xl sm:text-6xl md:text-7xl gradient-text select-none">
            {t("intro.hello")}
          </h1>
        </div>
      )}

      {/* Navigation Bar - Fixed Position */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <span className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">PH</span>
              <div className="hidden md:flex gap-6">
                <ScrollLink href="#inicio">{t("nav.home")}</ScrollLink>
                <ScrollLink href="#projetos">{t("nav.projects")}</ScrollLink>
                <ScrollLink href="#sobre">{t("nav.about")}</ScrollLink>
                <ScrollLink href="#habilidades">{t("nav.skills")}</ScrollLink>
                <ScrollLink href="#certificados">{t("nav.certificates")}</ScrollLink>
                <ScrollLink href="#contato">{t("nav.contact")}</ScrollLink>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => i18n.changeLanguage("en")}
                className={`text-sm font-medium px-2 py-1 rounded transition-colors ${!isPt ? "text-primary underline" : "text-muted-foreground hover:text-foreground"}`}
                aria-label="English"
              >
                EN
              </button>
              <span className="text-muted-foreground/60 hidden sm:inline">|</span>
              <button
                type="button"
                onClick={() => i18n.changeLanguage("pt")}
                className={`text-sm font-medium px-2 py-1 rounded transition-colors ${isPt ? "text-primary underline" : "text-muted-foreground hover:text-foreground"}`}
                aria-label="Português"
              >
                PT
              </button>
              <ThemeToggle />
              {/* Menu mobile */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px] flex flex-col pt-10">
                  <nav className="flex flex-col gap-4">
                    <ScrollLink href="#inicio" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.home")}
                    </ScrollLink>
                    <ScrollLink href="#projetos" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.projects")}
                    </ScrollLink>
                    <ScrollLink href="#sobre" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.about")}
                    </ScrollLink>
                    <ScrollLink href="#habilidades" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.skills")}
                    </ScrollLink>
                    <ScrollLink href="#certificados" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.certificates")}
                    </ScrollLink>
                    <ScrollLink href="#contato" onNavigate={() => setMobileMenuOpen(false)} className="block py-2 text-base">
                      {t("nav.contact")}
                    </ScrollLink>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - split-screen com foto circular + blobs */}
      <section id="inicio" className="relative min-h-screen flex items-center px-4 overflow-hidden pt-20 scroll-mt-20">
        <div className="blob w-96 h-96 -top-32 -right-32" />
        <div className="blob w-80 h-80 top-1/2 -left-20" style={{ animationDelay: "1s" }} />
        <div className="blob w-64 h-64 bottom-20 right-1/3" style={{ animationDelay: "2s" }} />
        <div className="container mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <Badge variant="secondary" className="text-sm px-4 py-1.5 mb-4 group-badge">
              <span className="icon-float inline-flex">
                <Code2 className="w-3 h-3 mr-2 inline" />
              </span>
              {t("hero.badge")}
            </Badge>
            <p className="text-lg text-muted-foreground mb-2">{t("hero.greeting")}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 min-h-[80px] md:min-h-[100px]">
              <span className={`hero-name-font ${!showIntro ? "hero-eu-sou-animate" : "opacity-0"}`}>{t("hero.iAm")}</span>
              <span className={`gradient-text hero-name-font ${!showIntro ? "hero-name-animate" : "opacity-0"}`}>{displayedName}</span>
              <span className={!showIntro ? "animate-pulse hero-cursor-animate" : "opacity-0"}>|</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-2">{t("hero.role")}</p>
            <p className="text-muted-foreground mb-8 max-w-xl">
              {displayedSubtitle}
              {displayedSubtitle.length < subtitleText.length && <span className="animate-pulse">|</span>}
            </p>
            <div className="flex gap-3 justify-center lg:justify-start flex-wrap">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 hover-scale" asChild>
                <a href="mailto:Pedrooareas06@gmail.com">
                  <Mail className="w-4 h-4 mr-2" />
                  {t("hero.contact")}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="hover-scale" asChild>
                <a href="https://github.com/Pedrooareas06" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  {t("hero.github")}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="hover-scale" asChild>
                <a
                  href={`${import.meta.env.BASE_URL}Curriculo-Pedro.pdf`}
                  download="Curriculo-Pedro.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {t("hero.resume")}
                </a>
              </Button>
            </div>
            <div className="flex gap-3 justify-center lg:justify-start mt-6">
              <Button variant="ghost" size="icon" className="hover-scale" asChild>
                <a href="https://github.com/Pedrooareas06" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover-scale" asChild>
                <a href="https://www.linkedin.com/in/pedrohenriquefrontend/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover-scale" asChild>
                <a href="mailto:Pedrooareas06@gmail.com">
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Projeto em Destaque - card grande 2 colunas (logo após o início) */}
      <section id="projeto-destaque" className="py-16 px-4">
        <SectionReveal>
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">{t("featured.title")}</h2>
          <p className="text-muted-foreground mb-8">{t("featured.subtitle")}</p>
          {(() => {
            const featured = projects.find((p) => (p as { featured?: boolean }).featured);
            if (!featured) return null;
            const nx = featuredMouse ? featuredMouse.x : 0.5;
            const ny = featuredMouse ? featuredMouse.y : 0.5;
            const rotX = (0.5 - ny) * 10;
            const rotY = (nx - 0.5) * 10;
            const scale = featuredMouse ? 1.02 : 1;
            return (
              <div
                className="featured-project-wrap rounded-2xl overflow-hidden"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width;
                  const y = (e.clientY - rect.top) / rect.height;
                  setFeaturedMouse({ x, y });
                }}
                onMouseLeave={() => setFeaturedMouse(null)}
              >
                <Card
                  className="featured-project-inner p-0 overflow-hidden bg-card border-0 flex flex-col md:flex-row transition-transform duration-200 ease-out"
                  style={{
                    transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
                  }}
                >
                  <div className="md:w-1/2 relative h-64 md:h-auto md:min-h-[320px]">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex justify-end mb-2">
                      <Badge variant="secondary">{t("featured.badge")}</Badge>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">{featured.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-4">{featured.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featured.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      <Button className="bg-primary hover:bg-primary/90" asChild>
                        <a href={featured.liveLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          {t("featured.viewProject")}
                        </a>
                      </Button>
                      <Button variant="outline" asChild>
                        <a href={featured.repoLink} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          {t("featured.repository")}
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })()}
        </div>
        </SectionReveal>
      </section>

      {/* Projetos - outros projetos em grid com card-3d */}
      <section id="projetos" className="py-20 px-4 bg-secondary/30 scroll-mt-20">
        <SectionReveal>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{t("projects.title")}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects
              .filter((p) => !(p as { featured?: boolean }).featured)
              .map((project, index) => (
                <Card
                  key={project.title}
                  onClick={() => setSelectedProject(project)}
                  className="p-6 card-3d overflow-hidden group cursor-pointer"
                >
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full hover-scale">
                    {t("projects.viewDetails")}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Card>
              ))}
          </div>
        </div>
        </SectionReveal>
      </section>

      {/* About Section */}
      <section id="sobre" className="scroll-mt-20">
        <AboutSection showFullAbout={showFullAbout} setShowFullAbout={setShowFullAbout} />
      </section>

      {/* Trajetória Section - alternado esquerda / direita */}
      <section id="trajetoria" className="py-20 px-4 bg-secondary/30">
        <SectionReveal>
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{t("trajectory.title")}</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-px bg-primary/30 hidden md:block" />
            {trajectory.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={`${item.company}-${index}`}
                  className={`relative flex flex-col md:flex-row gap-4 mb-10 last:mb-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`md:w-1/2 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                    <div className="bg-card rounded-lg p-4 shadow-sm inline-block w-full md:max-w-[85%]">
                      <p className="text-sm text-muted-foreground">{item.period}</p>
                      <h3 className="font-bold text-foreground">{item.company}</h3>
                      <p className="font-medium text-foreground mt-1">{item.role}</p>
                      {item.current && (
                        <Badge variant="default" className="mt-2 text-xs">{t("trajectory.current")}</Badge>
                      )}
                    </div>
                  </div>
                  <div className="absolute left-1/2 top-5 w-3 h-3 rounded-full bg-primary border-4 border-background -translate-x-1/2 hidden md:block" />
                  <div className="md:w-1/2 flex-shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
        </SectionReveal>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-20 px-4 scroll-mt-20">
        <SectionReveal>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{t("skills.title")}</h2>
          
          {/* Hard Skills */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-6 text-center">{t("skills.technologies")}</h3>
            <p className="text-center text-sm text-muted-foreground mb-4 flex items-center justify-center gap-2">
              <Info className="w-4 h-4" />
              {t("skills.technologiesHint")}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <Badge 
                    key={skill.name} 
                    variant="secondary" 
                    onClick={() => setSelectedTech(skill)}
                    className="text-base px-6 py-2 hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer hover-scale animate-fade-in flex items-center gap-2"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <Icon className="w-4 h-4" />
                    {skill.name}
                  </Badge>
                );
              })}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">{t("skills.softSkills")}</h3>
            <p className="text-center text-sm text-muted-foreground mb-4 flex items-center justify-center gap-2">
              <Info className="w-4 h-4" />
              {t("skills.softSkillsHint")}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <Card 
                    key={skill.name} 
                    onClick={() => setSelectedSoftSkill(skill)}
                    className="p-4 hover:shadow-xl transition-all card-3d cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
        </SectionReveal>
      </section>

      {/* Certificados e Formação */}
      <section id="certificados" className="py-20 px-4 bg-secondary/30 scroll-mt-20">
        <SectionReveal>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{t("certificates.title")}</h2>
          {/* Formação - card junto aos certificados */}
          <div className="mb-10">
            <h3 className="text-xl font-semibold mb-4 text-center">{t("certificates.education")}</h3>
            <div className="flex justify-center">
              <Card className="p-6 card-3d max-w-md w-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-muted-foreground text-sm">{t("certificates.studying")}</p>
                    <h3 className="text-lg font-bold mt-1">{t("certificates.softwareEngineering")}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{t("certificates.estacio")}</p>
                    <p className="text-xs text-primary font-semibold mt-2">{t("certificates.progress")}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-4 text-center">{t("certificates.certificatesLabel")}</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <Card 
                key={cert.title} 
                className="p-6 hover:shadow-lg transition-all card-3d flex flex-col min-h-[220px]"
              >
                <div className="flex items-start gap-3 mb-4 flex-1">
                  <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold mb-1 line-clamp-3">{cert.title}</h3>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{cert.instructor}</p>
                    <p className="text-xs text-primary font-semibold mt-2">{cert.progress}</p>
                  </div>
                </div>
                <div className="mt-auto pt-2">
                  {cert.link !== "#" ? (
                    <Button variant="ghost" size="sm" className="w-full justify-center" asChild>
                      <a href={cert.link} target="_blank" rel="noopener noreferrer">
                        {t("certificates.viewCertificate")}
                        <ExternalLink className="w-3 h-3 ml-2" />
                      </a>
                    </Button>
                  ) : (
                    <div className="text-center">
                      <Badge variant="secondary" className="text-xs">
                        {cert.progress === "Iniciar" ? t("certificates.start") : cert.progress === "Concluído" || cert.progress === "100%" ? t("certificates.completed") : cert.progress}
                      </Badge>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
        </SectionReveal>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4 bg-secondary/30 scroll-mt-20">
        <SectionReveal>
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("contact.title")}</h2>
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in">
            {t("contact.message")}
          </p>
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 hover-scale" asChild>
            <a href="mailto:Pedrooareas06@gmail.com">
              <Mail className="w-4 h-4 mr-2" />
              Pedrooareas06@gmail.com
            </a>
          </Button>
        </div>
        </SectionReveal>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="animate-fade-in">{t("footer.rights")}</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Pedrooareas06" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/pedrohenriquefrontend/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:Pedrooareas06@gmail.com" className="hover:text-foreground transition-colors" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedTech && (
        <TechModal isOpen={!!selectedTech} onClose={() => setSelectedTech(null)} tech={selectedTech} />
      )}
      {selectedSoftSkill && (
        <SoftSkillModal isOpen={!!selectedSoftSkill} onClose={() => setSelectedSoftSkill(null)} skill={selectedSoftSkill} />
      )}
      {selectedProject && (
        <ProjectModal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} project={selectedProject} />
      )}
    </div>
  );
};

const AboutSection = ({ showFullAbout, setShowFullAbout }: { showFullAbout: boolean; setShowFullAbout: (value: boolean) => void }) => {
  const { t } = useTranslation();
  const shortAbout = t("about.short");
  const fullAbout = t("about.full");

  const { displayedText, elementRef } = useInViewTypewriter({
    text: showFullAbout ? fullAbout : shortAbout,
    speed: 10
  });

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold whitespace-nowrap">{t("about.title")}</h2>
        <div className="h-px flex-1 bg-border" />
      </div>
      <Card className="p-8 md:p-10 card-3d">
        <div ref={elementRef} className="text-lg text-foreground leading-relaxed whitespace-pre-line">
          {displayedText}
          {displayedText.length < (showFullAbout ? fullAbout.length : shortAbout.length) && (
            <span className="animate-pulse text-primary">|</span>
          )}
        </div>
        {!showFullAbout && displayedText.length >= shortAbout.length && (
          <Button
            onClick={() => setShowFullAbout(true)}
            variant="ghost"
            className="mt-6 text-primary hover:text-primary/80"
          >
            {t("about.readFullStory")}
          </Button>
        )}
      </Card>
    </div>
  );
};

export default Index;
