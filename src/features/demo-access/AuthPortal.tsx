"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Moon,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  UserRound,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { usePageMotion } from "@/src/hooks/usePageMotion";
import { writeStored } from "@/src/lib/storage";
import type { Role } from "@/src/types/domain";
export function AuthPortal({
  onAuth,
  lightTheme,
  onTheme,
}: {
  onAuth: (role: Role, name: string) => void;
  lightTheme: boolean;
  onTheme: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const motionRef = usePageMotion(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accessAlert, setAccessAlert] = useState(false);
  const [highlightDemos, setHighlightDemos] = useState(false);
  const [effectsPaused, setEffectsPaused] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Preencha e-mail e senha.");
      return;
    }
    if (mode === "register") {
      if (!name.trim()) return toast.error("Informe seu nome.");
      if (password.length < 6)
        return toast.error("Use uma senha com pelo menos 6 caracteres.");
      if (password !== confirm) return toast.error("As senhas não coincidem.");
      writeStored("flowtask-demo-account", { name: name.trim() });
      toast.success("Conta demonstrativa criada neste navegador.");
      onAuth("junior", name.trim());
      return;
    }
    setAccessAlert(true);
  }

  const demos: { role: Role; name: string; label: string; access: string }[] = [
    {
      role: "junior",
      name: "Cauã Júnior",
      label: "Júnior",
      access: "Executa suas tarefas",
    },
    {
      role: "lead",
      name: "Mariana Tech Lead",
      label: "Tech Lead",
      access: "Cria e supervisiona",
    },
    {
      role: "admin",
      name: "Rafael Admin",
      label: "Administrador",
      access: "Acesso completo",
    },
  ];
  return (
    <main
      ref={motionRef}
      className={`auth-portal ${lightTheme ? "auth-light" : ""}`}
    >
      <button
        className="auth-theme-toggle"
        onClick={onTheme}
        aria-label={lightTheme ? "Ativar tema escuro" : "Ativar tema claro"}
      >
        {lightTheme ? <Moon size={18} /> : <Sun size={18} />}
        <span>{lightTheme ? "Escuro" : "Claro"}</span>
      </button>
      <div
        className="auth-corner-art"
        aria-hidden="true"
        data-paused={effectsPaused}
      >
        <div className="auth-energy-particles">
          <span />
          <span />
          <span />
        </div>
        <div className="circuit circuit-left">
          <i />
          <i />
          <i />
        </div>
        <div className="circuit circuit-right">
          <i />
          <i />
          <i />
        </div>
        <div className="dashboard-ghost ghost-left">
          <span>DO PLANO À ENTREGA</span>
          <strong>Flow.</strong>
          <i />
          <i />
          <i />
        </div>
        <div className="dashboard-ghost ghost-right">
          <span>TRABALHO EM MOVIMENTO</span>
          <div>
            {[38, 67, 48, 83, 61].map((height) => (
              <i key={height} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
      <button
        className="auth-motion-toggle"
        onClick={() => setEffectsPaused((paused) => !paused)}
        aria-label={
          effectsPaused
            ? "Retomar animações de fundo"
            : "Pausar animações de fundo"
        }
        aria-pressed={effectsPaused}
      >
        {effectsPaused ? <Play size={14} /> : <Pause size={14} />}
        <span>{effectsPaused ? "Retomar efeitos" : "Pausar efeitos"}</span>
      </button>
      <aside className="auth-intro">
        <p className="eyebrow">Um espaço para fazer acontecer</p>
        <h2>
          Menos ruído.
          <br />
          Mais trabalho
          <br />
          <em>em movimento.</em>
        </h2>
        <p>
          Do primeiro rascunho à entrega aprovada. Organize prioridades,
          acompanhe o time e encontre o seu ritmo.
        </p>
        <div className="auth-intro-foot">
          <span className="status-dot green" /> Explore com um perfil
          demonstrativo
        </div>
      </aside>
      <section className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark">
            <span />
            <span />
          </span>
          <div>
            <strong>FlowTask</strong>
            <small>PROJECT INTELLIGENCE</small>
          </div>
        </div>
        <div className="auth-heading">
          <p>{mode === "login" ? "BEM-VINDO DE VOLTA" : "NOVO ACESSO"}</p>
          <h1>
            {mode === "login" ? "Acesse seu workspace" : "Crie sua conta"}
          </h1>
          <span>
            {mode === "login"
              ? "Escolha um perfil abaixo para explorar a demonstração local."
              : "Comece com um perfil Júnior demonstrativo."}
          </span>
        </div>
        <form onSubmit={submit}>
          {mode === "register" && (
            <label>
              <UserRound size={16} />
              <input
                aria-label="Nome completo"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nome completo"
              />
            </label>
          )}
          <label>
            <Mail size={16} />
            <input
              aria-label="E-mail"
              autoComplete="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
            />
          </label>
          <label>
            <LockKeyhole size={16} />
            <input
              aria-label="Senha"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </label>
          {mode === "register" && (
            <label>
              <ShieldCheck size={16} />
              <input
                aria-label="Confirmar senha"
                autoComplete="new-password"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Confirmar senha"
              />
            </label>
          )}
          <button className="auth-submit" type="submit">
            {mode === "login" ? "Entrar" : "Criar conta"}
          </button>
        </form>
        <div className="auth-switch">
          {mode === "login" ? "Ainda não tem conta?" : "Já possui uma conta?"}
          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Cadastre-se" : "Fazer login"}
          </button>
        </div>
        <div className="demo-access">
          <span>ACESSOS DEMONSTRATIVOS</span>
        </div>
        <div
          ref={demoRef}
          className={`demo-roles ${highlightDemos ? "demo-roles-highlight" : ""}`}
        >
          {demos.map((demo) => (
            <button
              key={demo.role}
              onClick={() => onAuth(demo.role, demo.name)}
            >
              <b>{demo.label}</b>
              <small>{demo.access}</small>
            </button>
          ))}
        </div>
        <p className="auth-disclaimer">
          Demonstração Front-End: contas e permissões são simuladas e os dados
          ficam apenas neste navegador.
        </p>
      </section>
      <Dialog open={accessAlert} onOpenChange={setAccessAlert}>
        <DialogContent className="demo-alert">
          <DialogHeader>
            <DialogTitle>Este é um espaço de demonstração</DialogTitle>
          </DialogHeader>
          <div className="demo-alert-body">
            <span>
              <ShieldCheck size={21} />
            </span>
            <DialogDescription>
              O FlowTask não possui login real. Para começar, crie uma conta
              demonstrativa neste navegador ou escolha um perfil de exemplo.
              Nenhuma senha é enviada a um servidor ou salva.
            </DialogDescription>
          </div>
          <div className="demo-alert-actions">
            <Button
              onClick={() => {
                setAccessAlert(false);
                setMode("register");
              }}
            >
              Criar conta demonstrativa
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setAccessAlert(false);
                setHighlightDemos(true);
                setTimeout(() => setHighlightDemos(false), 1800);
                requestAnimationFrame(() =>
                  demoRef.current?.scrollIntoView({
                    behavior: window.matchMedia(
                      "(prefers-reduced-motion: reduce)",
                    ).matches
                      ? "instant"
                      : "smooth",
                    block: "center",
                  }),
                );
              }}
            >
              Escolher um perfil
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
