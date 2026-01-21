import { useEffect, useRef, useState } from "react";

type Section = "home" | "explore" | "curriculo" | "projetos" | "jogos" | "empresa" | "contato";

function Index() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = (section: Section) => {
    if (section === activeSection) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSection(section);
      setTimeout(() => setIsTransitioning(false), 100);
    }, 400);
  };

  // Animated stars background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    interface Star {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      pulse: number;
      color: string;
    }

    const colors = ["#00ff88", "#00ffff", "#aa88ff", "#ffffff", "#ff66cc"];
    const stars: Star[] = Array.from({ length: 250 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random(),
      pulse: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    // Nebula clouds
    interface Nebula {
      x: number;
      y: number;
      radius: number;
      color: string;
      opacity: number;
    }

    const nebulae: Nebula[] = [
      { x: canvas.width * 0.2, y: canvas.height * 0.3, radius: 300, color: "#6b21a8", opacity: 0.03 },
      { x: canvas.width * 0.8, y: canvas.height * 0.7, radius: 400, color: "#059669", opacity: 0.02 },
      { x: canvas.width * 0.5, y: canvas.height * 0.5, radius: 350, color: "#0891b2", opacity: 0.02 },
    ];

    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      active: boolean;
    }

    const shootingStars: ShootingStar[] = [];
    const createShootingStar = () => {
      if (Math.random() < 0.002 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: 0,
          length: Math.random() * 100 + 60,
          speed: Math.random() * 12 + 18,
          active: true,
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = "rgba(3, 3, 15, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw nebulae
      nebulae.forEach((nebula) => {
        const gradient = ctx.createRadialGradient(
          nebula.x,
          nebula.y,
          0,
          nebula.x,
          nebula.y,
          nebula.radius
        );
        gradient.addColorStop(0, nebula.color + "40");
        gradient.addColorStop(0.5, nebula.color + "15");
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.globalAlpha = nebula.opacity;
        ctx.beginPath();
        ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw stars
      stars.forEach((star) => {
        star.pulse += 0.015;
        star.opacity = 0.3 + Math.sin(star.pulse) * 0.5;
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;

        if (star.size > 1.8) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 4, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            star.x,
            star.y,
            0,
            star.x,
            star.y,
            star.size * 4
          );
          gradient.addColorStop(0, star.color + "30");
          gradient.addColorStop(1, "transparent");
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      });

      // Shooting stars
      createShootingStar();
      shootingStars.forEach((ss, i) => {
        if (!ss.active) return;
        ss.x += ss.speed;
        ss.y += ss.speed;

        const gradient = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - ss.length,
          ss.y - ss.length
        );
        gradient.addColorStop(0, "#ffffff");
        gradient.addColorStop(0.2, "#00ffff");
        gradient.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.length, ss.y - ss.length);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (ss.x > canvas.width || ss.y > canvas.height) {
          shootingStars.splice(i, 1);
        }
      });

      requestAnimationFrame(animate);
    };

    ctx.fillStyle = "#03030f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    animate();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#03030f]">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0" />

      {/* Transition Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#03030f] pointer-events-none transition-opacity duration-400 ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Mini Navigation - visible when not on home */}
        {activeSection !== "home" && (
          <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <button
                onClick={() => navigateTo("home")}
                className="font-orbitron text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
              >
                ⟨ PORTAL
              </button>
              <div className="flex gap-6">
                {[
                  { key: "explore", label: "Explorar" },
                  { key: "curriculo", label: "Currículo" },
                  { key: "projetos", label: "Projetos" },
                  { key: "jogos", label: "Jogos" },
                  { key: "empresa", label: "Empresa" },
                  { key: "contato", label: "Contato" },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => navigateTo(item.key as Section)}
                    className={`text-sm transition-all duration-300 relative group ${
                      activeSection === item.key
                        ? "text-emerald-400"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300 ${
                        activeSection === item.key ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </nav>
        )}

        {/* HOME - Universe Entry Point */}
        {activeSection === "home" && (
          <section className="min-h-screen flex items-center justify-center px-6">
            <div className="text-center max-w-5xl mx-auto">
              {/* Portal Ring Animation */}
              <div className="relative inline-block mb-12">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 md:w-80 md:h-80 border border-emerald-500/20 rounded-full animate-spin-slow" />
                  <div className="absolute w-72 h-72 md:w-96 md:h-96 border border-cyan-500/10 rounded-full animate-spin-reverse" />
                  <div className="absolute w-56 h-56 md:w-72 md:h-72 border border-purple-500/15 rounded-full animate-pulse-slow" />
                </div>
                <div className="relative z-10 animate-float">
                  <span className="inline-block text-xs tracking-[0.5em] text-emerald-400/60 mb-2 font-mono uppercase">
                    Bem-vindo ao universo
                  </span>
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none mb-6 animate-slide-up">
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-200 to-emerald-400">
                  Powerful
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 animate-gradient-shift">
                  Code
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4 animate-fade-in-delayed font-light leading-relaxed">
                Código que cria{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 font-medium">
                  universos digitais
                </span>
              </p>
              <p className="text-gray-500 text-sm md:text-base mb-16 animate-fade-in-delayed-2">
                Sites • Apps • Jogos • Experiências Interativas
              </p>

              {/* Portal Navigation Buttons */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in-delayed-3">
                <button
                  onClick={() => navigateTo("explore")}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-500 hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-3xl mb-3 block">🚀</span>
                  <span className="text-white font-semibold block text-sm">Explorar</span>
                  <span className="text-gray-500 text-xs">tudo em um lugar</span>
                </button>

                <button
                  onClick={() => navigateTo("curriculo")}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-3xl mb-3 block">🧠</span>
                  <span className="text-white font-semibold block text-sm">Ver Currículo</span>
                  <span className="text-gray-500 text-xs">modo recrutador</span>
                </button>

                <button
                  onClick={() => navigateTo("projetos")}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-3xl mb-3 block">🧩</span>
                  <span className="text-white font-semibold block text-sm">Projetos</span>
                  <span className="text-gray-500 text-xs">trabalhos reais</span>
                </button>

                <button
                  onClick={() => navigateTo("jogos")}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-orange-500/5 border border-pink-500/20 hover:border-pink-400/50 transition-all duration-500 hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-3xl mb-3 block">🎮</span>
                  <span className="text-white font-semibold block text-sm">Jogos</span>
                  <span className="text-gray-500 text-xs">experimentos</span>
                </button>
              </div>

              {/* Secondary Links */}
              <div className="flex justify-center gap-8 mt-12 animate-fade-in-delayed-3">
                <button
                  onClick={() => navigateTo("empresa")}
                  className="text-gray-500 hover:text-emerald-400 text-sm transition-colors duration-300"
                >
                  Sobre a Empresa →
                </button>
                <button
                  onClick={() => navigateTo("contato")}
                  className="text-gray-500 hover:text-cyan-400 text-sm transition-colors duration-300"
                >
                  Contato →
                </button>
              </div>
            </div>
          </section>
        )}

        {/* EXPLORE - Everything Section */}
        {activeSection === "explore" && (
          <section className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-emerald-400 text-sm tracking-widest font-mono mb-4 block">
                  // EXPLORAR TUDO
                </span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                  O Universo{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    Completo
                  </span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Navegue por todos os portais do universo PowerfulCode
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { key: "curriculo", icon: "🧠", title: "Currículo", desc: "Quem é Thiago, skills, experiência", color: "purple" },
                  { key: "projetos", icon: "🧩", title: "Projetos", desc: "Sites, apps e trabalhos reais", color: "cyan" },
                  { key: "jogos", icon: "🎮", title: "Jogos", desc: "Experimentos e jogos interativos", color: "pink" },
                  { key: "empresa", icon: "🏢", title: "PowerfulCode", desc: "Sobre o estúdio criativo", color: "emerald" },
                  { key: "contato", icon: "💬", title: "Contato", desc: "Vamos criar algo juntos", color: "orange" },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => navigateTo(item.key as Section)}
                    className={`group text-left p-8 rounded-2xl bg-gradient-to-br from-${item.color}-500/10 to-transparent border border-white/10 hover:border-${item.color}-400/50 transition-all duration-500 hover:scale-[1.02]`}
                  >
                    <span className="text-4xl mb-4 block">{item.icon}</span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CURRÍCULO - Resume Mode */}
        {activeSection === "curriculo" && (
          <section className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-5xl mx-auto">
              {/* Special Header */}
              <div className="text-center mb-16">
                <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6">
                  <span className="text-purple-400 text-xs tracking-widest font-mono uppercase">
                    🧠 Modo Recrutador Ativado
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Este não é um{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    currículo comum
                  </span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  É uma janela para o universo de quem transforma código em experiências
                </p>
              </div>

              {/* Who is Thiago */}
              <div className="grid lg:grid-cols-3 gap-8 mb-16">
                <div className="lg:col-span-2 p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                  <span className="text-purple-400 text-sm tracking-widest font-mono mb-4 block">
                    // QUEM É THIAGO
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">Desenvolvedor Full-Stack & Criativo</h3>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    Desenvolvedor apaixonado por criar experiências digitais que vão além do básico. 
                    Combino código limpo com design criativo para construir sites, apps e jogos 
                    que realmente fazem a diferença.
                  </p>
                  <p className="text-gray-400 leading-relaxed">
                    Fundador da PowerfulCode, estúdio focado em transformar ideias em realidade digital.
                    Cada projeto é uma oportunidade de criar algo único e memorável.
                  </p>
                </div>

                {/* Profile Photo Space */}
                <div className="relative">
                  <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-white/10 overflow-hidden flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-2 border-dashed border-purple-500/30 flex items-center justify-center">
                      <svg className="w-16 h-16 text-purple-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl opacity-30 -z-10" />
                </div>
              </div>

              {/* Skills & Technologies */}
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                  <span className="text-cyan-400 text-sm tracking-widest font-mono mb-4 block">
                    // TECNOLOGIAS
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
                      "Python", "HTML5", "CSS3", "Tailwind", "Three.js",
                      "Unity", "C#", "PostgreSQL", "MongoDB", "Git"
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 text-sm rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                  <span className="text-emerald-400 text-sm tracking-widest font-mono mb-4 block">
                    // HABILIDADES
                  </span>
                  <div className="space-y-4">
                    {[
                      { name: "Front-end Development", level: 95 },
                      { name: "Back-end Development", level: 85 },
                      { name: "UI/UX Design", level: 80 },
                      { name: "Game Development", level: 75 },
                      { name: "Creative Problem Solving", level: 90 },
                    ].map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-300 text-sm">{skill.name}</span>
                          <span className="text-emerald-400 text-sm">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 mb-16">
                <span className="text-pink-400 text-sm tracking-widest font-mono mb-6 block">
                  // EXPERIÊNCIA
                </span>
                <div className="space-y-8">
                  <div className="relative pl-8 border-l-2 border-pink-500/30">
                    <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-pink-500" />
                    <span className="text-pink-400 text-sm font-mono">2023 - Presente</span>
                    <h4 className="text-xl font-bold text-white mt-1">Fundador & Lead Developer</h4>
                    <p className="text-gray-400">PowerfulCode Studio</p>
                    <p className="text-gray-500 mt-2 text-sm">
                      Criação de sites, aplicações web e jogos interativos para clientes diversos.
                    </p>
                  </div>
                  <div className="relative pl-8 border-l-2 border-purple-500/30">
                    <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-purple-500" />
                    <span className="text-purple-400 text-sm font-mono">2021 - 2023</span>
                    <h4 className="text-xl font-bold text-white mt-1">Desenvolvedor Full-Stack</h4>
                    <p className="text-gray-400">Freelancer</p>
                    <p className="text-gray-500 mt-2 text-sm">
                      Desenvolvimento de projetos web personalizados e soluções digitais.
                    </p>
                  </div>
                </div>
              </div>

              {/* GitHub CTA */}
              <div className="text-center">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-semibold transition-all duration-300 hover:scale-105"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  Ver GitHub
                </a>
              </div>
            </div>
          </section>
        )}

        {/* PROJETOS - Projects Showcase */}
        {activeSection === "projetos" && (
          <section className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-cyan-400 text-sm tracking-widest font-mono mb-4 block">
                  // TRABALHOS REAIS
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Projetos que{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                    provam o valor
                  </span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Cada projeto é uma história de problemas resolvidos e ideias transformadas em realidade
                </p>
              </div>

              {/* Category Filters */}
              <div className="flex justify-center gap-4 mb-12">
                {[
                  { label: "Todos", color: "white" },
                  { label: "Sites", color: "cyan" },
                  { label: "Apps", color: "emerald" },
                  { label: "Jogos", color: "pink" },
                ].map((cat) => (
                  <button
                    key={cat.label}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      cat.label === "Todos"
                        ? "bg-white/10 text-white border border-white/20"
                        : `text-gray-400 hover:text-${cat.color}-400 hover:bg-${cat.color}-500/10 border border-transparent hover:border-${cat.color}-500/30`
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Projects Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: "E-commerce Platform",
                    desc: "Plataforma completa de vendas online com carrinho, pagamentos e painel admin",
                    type: "Site",
                    typeColor: "cyan",
                    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
                    image: "/placeholder-project.jpg",
                  },
                  {
                    title: "Task Management App",
                    desc: "Aplicativo de produtividade com drag & drop, colaboração em tempo real",
                    type: "App",
                    typeColor: "emerald",
                    tech: ["React", "Firebase", "Node.js", "Socket.io"],
                    image: "/placeholder-project.jpg",
                  },
                  {
                    title: "Space Runner",
                    desc: "Jogo endless runner com temática espacial e sistema de conquistas",
                    type: "Jogo",
                    typeColor: "pink",
                    tech: ["Unity", "C#", "WebGL"],
                    image: "/placeholder-project.jpg",
                  },
                  {
                    title: "Portfolio Criativo",
                    desc: "Site portfolio com animações avançadas e design futurista",
                    type: "Site",
                    typeColor: "cyan",
                    tech: ["React", "Three.js", "GSAP", "Tailwind"],
                    image: "/placeholder-project.jpg",
                  },
                  {
                    title: "Dashboard Analytics",
                    desc: "Painel de métricas com visualizações interativas e relatórios",
                    type: "App",
                    typeColor: "emerald",
                    tech: ["React", "D3.js", "Express", "MongoDB"],
                    image: "/placeholder-project.jpg",
                  },
                  {
                    title: "Puzzle Quest",
                    desc: "Jogo de puzzles com níveis progressivos e modo multiplayer",
                    type: "Jogo",
                    typeColor: "pink",
                    tech: ["Unity", "C#", "Photon"],
                    image: "/placeholder-project.jpg",
                  },
                ].map((project, i) => (
                  <div
                    key={project.title}
                    className="group relative rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-cyan-500/30 transition-all duration-500 overflow-hidden"
                  >
                    {/* Image Area */}
                    <div className="aspect-video bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03030f] via-transparent to-transparent z-10" />
                      <span className="text-6xl opacity-30">📁</span>
                      
                      {/* Type Badge */}
                      <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-${project.typeColor}-500/20 text-${project.typeColor}-400 border border-${project.typeColor}-500/30 z-20`}>
                        {project.type}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 relative z-10">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                        {project.desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* JOGOS - Games & Experiments Section */}
        {activeSection === "jogos" && (
          <section className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-pink-400 text-sm tracking-widest font-mono mb-4 block">
                  // EXPERIMENTOS & JOGOS
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Onde código vira{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">
                    diversão
                  </span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Jogos, experimentos interativos e projetos criativos que mostram o que acontece quando código encontra imaginação
                </p>
              </div>

              {/* Featured Game */}
              <div className="mb-16 p-8 rounded-3xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/20 relative overflow-hidden">
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-semibold border border-pink-500/30">
                  ⭐ Destaque
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-4">Cosmic Escape</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      Jogo espacial com física realista, múltiplos níveis e sistema de conquistas. 
                      Navegue por asteroides, colete recursos e escape das galáxias perigosas.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["Unity", "C#", "WebGL", "Shader Graph"].map((tech) => (
                        <span key={tech} className="px-3 py-1 text-xs rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-semibold hover:scale-105 transition-transform">
                      🎮 Jogar Demo
                    </button>
                  </div>
                  <div className="aspect-video rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-white/10">
                    <span className="text-8xl opacity-50">🚀</span>
                  </div>
                </div>
              </div>

              {/* Games Grid */}
              <h3 className="text-2xl font-bold text-white mb-8">
                Mais <span className="text-pink-400">experimentos</span>
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {[
                  {
                    title: "Puzzle Dimensions",
                    desc: "Jogo de puzzles com mecânicas de gravidade alterada",
                    icon: "🧩",
                    tech: ["Unity", "C#"],
                    status: "Jogável",
                  },
                  {
                    title: "Particle Symphony",
                    desc: "Experimento visual interativo com sistemas de partículas",
                    icon: "✨",
                    tech: ["Three.js", "WebGL"],
                    status: "Demo",
                  },
                  {
                    title: "AI Maze Runner",
                    desc: "Labirinto gerado proceduralmente com IA adaptativa",
                    icon: "🤖",
                    tech: ["Python", "Pygame"],
                    status: "Em Dev",
                  },
                  {
                    title: "Rhythm Blaster",
                    desc: "Jogo musical com reconhecimento de batidas",
                    icon: "🎵",
                    tech: ["Unity", "FMOD"],
                    status: "Protótipo",
                  },
                  {
                    title: "Vector Wars",
                    desc: "Shooter arcade com gráficos vetoriais estilizados",
                    icon: "🔫",
                    tech: ["Canvas", "JavaScript"],
                    status: "Jogável",
                  },
                  {
                    title: "Fluid Simulator",
                    desc: "Simulação de fluidos em tempo real",
                    icon: "💧",
                    tech: ["WebGL", "GLSL"],
                    status: "Experimento",
                  },
                ].map((game) => (
                  <div
                    key={game.title}
                    className="group p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-pink-500/30 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">{game.icon}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        game.status === "Jogável" 
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : game.status === "Demo"
                          ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                          : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                      }`}>
                        {game.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                      {game.title}
                    </h4>
                    <p className="text-gray-400 text-sm mb-4">{game.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {game.tech.map((t) => (
                        <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 text-gray-500">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Creative Statement */}
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-pink-500/5 to-purple-500/5 border border-white/5">
                <p className="text-xl text-gray-300 italic mb-4">
                  "Jogos não são só entretenimento — são a prova de que código pode criar mundos inteiros."
                </p>
                <p className="text-gray-500 text-sm">
                  Criatividade + Código + Visão = Experiências Inesquecíveis
                </p>
              </div>
            </div>
          </section>
        )}

        {/* EMPRESA - Studio Section */}
        {activeSection === "empresa" && (
          <section className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-emerald-400 text-sm tracking-widest font-mono mb-4 block">
                  // ESTÚDIO CRIATIVO
                </span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    PowerfulCode
                  </span>
                </h2>
                <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                  A PowerfulCode é um estúdio criativo focado em sites, aplicações e jogos interativos. 
                  Unimos design, tecnologia e criatividade para criar experiências digitais únicas.
                </p>
              </div>

              {/* Mission Statement */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/20 mb-16 text-center">
                <p className="text-xl md:text-2xl text-gray-200 italic">
                  "Transformamos ideias em universos digitais — cada linha de código é uma oportunidade de criar algo extraordinário."
                </p>
              </div>

              {/* Services Grid */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">
                  O que{" "}
                  <span className="text-emerald-400">criamos</span>
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: "🌐",
                      title: "Sites e Landing Pages",
                      desc: "Sites modernos, rápidos e que convertem. Design único para cada projeto.",
                    },
                    {
                      icon: "📱",
                      title: "Apps Web",
                      desc: "Aplicações web completas com interfaces intuitivas e performance.",
                    },
                    {
                      icon: "🎮",
                      title: "Jogos",
                      desc: "Jogos interativos para web e mobile que engajam e divertem.",
                    },
                    {
                      icon: "🎨",
                      title: "Design & UI",
                      desc: "Interfaces visuais que impressionam e guiam o usuário.",
                    },
                    {
                      icon: "⚙️",
                      title: "Sistemas Simples",
                      desc: "Soluções sob medida para automatizar e organizar processos.",
                    },
                    {
                      icon: "✨",
                      title: "Experiências Únicas",
                      desc: "Projetos especiais que fogem do comum e marcam presença.",
                    },
                  ].map((service) => (
                    <div
                      key={service.title}
                      className="group p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-emerald-500/30 transition-all duration-300"
                    >
                      <span className="text-3xl mb-4 block">{service.icon}</span>
                      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Us */}
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                {[
                  { number: "01", title: "Código Limpo", desc: "Performance e manutenibilidade em primeiro lugar" },
                  { number: "02", title: "Design Único", desc: "Cada projeto tem sua identidade visual própria" },
                  { number: "03", title: "Suporte Real", desc: "Acompanhamos do início ao lançamento e além" },
                ].map((item) => (
                  <div key={item.number} className="text-center">
                    <span className="text-5xl font-black text-emerald-500/20 block mb-2">{item.number}</span>
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center">
                <p className="text-gray-400 mb-6">Pronto para criar algo incrível com a gente?</p>
                <button
                  onClick={() => navigateTo("contato")}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-semibold transition-all duration-300 hover:scale-105"
                >
                  Vamos Conversar
                  <span>→</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* CONTATO - Human Contact Section */}
        {activeSection === "contato" && (
          <section className="min-h-screen pt-24 pb-16 px-6 flex items-center justify-center">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-orange-400 text-sm tracking-widest font-mono mb-4 block">
                // VAMOS CONVERSAR
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Tem uma ideia?{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
                  Vamos criar algo juntos.
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                Seja um projeto, uma dúvida ou só um "olá" — estou sempre aberto para conversas 
                sobre código, design e ideias malucas. Escolhe o canal que preferir:
              </p>

              {/* Contact Links */}
              <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-12">
                {/* Email */}
                <a
                  href="mailto:contato@powerfulcode.dev"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-orange-500/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <span className="text-white font-semibold block">Email</span>
                    <span className="text-gray-500 text-sm">O clássico funciona</span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <span className="text-white font-semibold block">GitHub</span>
                    <span className="text-gray-500 text-sm">Veja meu código</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </div>
                  <div className="text-left">
                    <span className="text-white font-semibold block">LinkedIn</span>
                    <span className="text-gray-500 text-sm">Conecta comigo</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/5500000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-green-500/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                    <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div className="text-left">
                    <span className="text-white font-semibold block">WhatsApp</span>
                    <span className="text-gray-500 text-sm">Resposta rápida</span>
                  </div>
                </a>
              </div>

              {/* Friendly Note */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/5 to-pink-500/5 border border-white/5">
                <p className="text-gray-400 text-sm">
                  💡 Prefiro conversas genuínas a mensagens genéricas. 
                  Me conta sobre sua ideia, projeto ou só manda um salve — vou adorar ouvir de você!
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-8 px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                PowerfulCode
              </span>
              . Criando universos digitais.
            </p>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 5s ease infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out 0.2s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed {
          animation: fade-in 0.8s ease-out 0.6s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed-2 {
          animation: fade-in 0.8s ease-out 0.9s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed-3 {
          animation: fade-in 0.8s ease-out 1.2s forwards;
          opacity: 0;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-reverse {
          animation: spin-reverse 30s linear infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}

export default Index;
