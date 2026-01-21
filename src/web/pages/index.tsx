import { useEffect, useRef } from "react";

function Index() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    const stars: Star[] = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random(),
      pulse: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    // Shooting stars
    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      active: boolean;
    }

    const shootingStars: ShootingStar[] = [];
    const createShootingStar = () => {
      if (Math.random() < 0.003 && shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: 0,
          length: Math.random() * 80 + 50,
          speed: Math.random() * 10 + 15,
          active: true,
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = "rgba(5, 5, 20, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach((star) => {
        star.pulse += 0.02;
        star.opacity = 0.4 + Math.sin(star.pulse) * 0.4;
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

        // Glow effect for larger stars
        if (star.size > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            star.x,
            star.y,
            0,
            star.x,
            star.y,
            star.size * 3
          );
          gradient.addColorStop(0, star.color + "40");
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
        gradient.addColorStop(0.3, "#00ffff");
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

    // Initial fill
    ctx.fillStyle = "#050514";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    animate();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const projects = [
    {
      title: "Nebula Dashboard",
      desc: "Real-time analytics platform with interactive visualizations",
      tech: ["React", "D3.js", "Node.js"],
    },
    {
      title: "Quantum API",
      desc: "High-performance REST API with intelligent caching",
      tech: ["Rust", "PostgreSQL", "Redis"],
    },
    {
      title: "Stellar UI Kit",
      desc: "Component library with cosmic design system",
      tech: ["TypeScript", "Storybook", "CSS"],
    },
    {
      title: "Void Engine",
      desc: "3D rendering engine for web-based experiences",
      tech: ["WebGL", "Three.js", "GLSL"],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0" />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/20 border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <span className="font-orbitron text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              PC
            </span>
            <div className="flex gap-8">
              {["About", "Projects", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-fade-in">
              <span className="inline-block text-sm tracking-[0.3em] text-emerald-400 mb-6 font-mono opacity-80">
                WELCOME TO THE VOID
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-none mb-4 animate-slide-up">
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-200 to-emerald-400">
                Powerful
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 animate-gradient-shift">
                Code
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-delayed leading-relaxed">
              Crafting digital experiences that transcend the ordinary.
              <br />
              <span className="text-cyan-400">Full-stack developer</span> •{" "}
              <span className="text-emerald-400">Creative technologist</span>
            </p>
            <div className="flex gap-4 justify-center animate-fade-in-delayed-2">
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full font-semibold text-black overflow-hidden transition-transform hover:scale-105"
              >
                <span className="relative z-10">Explore Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border border-white/20 rounded-full font-semibold text-white hover:border-emerald-400 hover:text-emerald-400 transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Profile Photo Space */}
              <div className="relative group">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-emerald-500/10 to-purple-500/10 border border-white/10 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Placeholder for profile photo */}
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-2 border-dashed border-emerald-500/30 flex items-center justify-center">
                      <svg
                        className="w-20 h-20 text-emerald-400/50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                  </div>
                  {/* Orbital ring effect */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-72 h-72 border border-emerald-500/10 rounded-full animate-spin-slow" />
                    <div className="absolute w-80 h-80 border border-cyan-500/10 rounded-full animate-spin-reverse" />
                  </div>
                </div>
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 via-transparent to-purple-500/10 blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 -z-10" />
              </div>

              {/* About Content */}
              <div>
                <span className="text-emerald-400 text-sm tracking-widest font-mono mb-4 block">
                  // ABOUT ME
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Building the{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    Future
                  </span>
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  I'm a passionate developer who thrives at the intersection of
                  creativity and technology. With expertise spanning front-end
                  aesthetics to back-end architecture, I build solutions that
                  are as beautiful as they are functional.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  When I'm not coding, you'll find me exploring new
                  technologies, contributing to open source, or stargazing
                  for inspiration.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Node.js",
                    "Python",
                    "Rust",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm rounded-full bg-white/5 border border-white/10 text-gray-300 hover:border-emerald-400/50 hover:text-emerald-400 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-purple-400 text-sm tracking-widest font-mono mb-4 block">
                // SELECTED WORK
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Cosmic{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Creations
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, i) => (
                <div
                  key={project.title}
                  className="group relative rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 hover:border-emerald-500/30 transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Project number */}
                  <span className="absolute top-6 right-6 text-6xl font-black text-white/5 group-hover:text-emerald-500/10 transition-colors duration-500">
                    0{i + 1}
                  </span>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-cyan-400 text-sm tracking-widest font-mono mb-4 block">
              // LET'S CONNECT
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                Launch
              </span>{" "}
              Something?
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Whether you have a project in mind or just want to chat about
              the cosmos of code, I'm always excited to connect.
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-white group-hover:text-emerald-400 transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span className="text-white font-medium">GitHub</span>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@powerfulcode.dev"
                className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-black font-semibold">Email Me</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-green-400/50 hover:bg-green-500/10 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-white group-hover:text-green-400 transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="text-white font-medium group-hover:text-green-400 transition-colors">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                PowerfulCode
              </span>
              . Crafted with passion in the cosmos.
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
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-reverse {
          animation: spin-reverse 25s linear infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}

export default Index;
