"use client";

import {
  ArrowRight,
  Check,
  Code2,
  Layers3,
  Moon,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react";
import { useState } from "react";
import { usePageMotion } from "@/src/hooks/usePageMotion";
import type { Role } from "@/src/types/domain";
import { EnergyCircuits } from "./EnergyCircuits";

const demos = [
  {
    role: "junior" as Role,
    name: "Cauã Júnior",
    label: "Júnior",
    eyebrow: "NA PRÁTICA",
    description:
      "Execute tarefas, registre seu foco e envie entregas para revisão.",
    icon: Code2,
  },
  {
    role: "lead" as Role,
    name: "Mariana Tech Lead",
    label: "Tech Lead",
    eyebrow: "VISÃO DE EQUIPE",
    description:
      "Organize projetos, distribua tarefas e acompanhe as entregas do time.",
    icon: Users,
  },
  {
    role: "admin" as Role,
    name: "Rafael Admin",
    label: "Administrador",
    eyebrow: "CONTROLE COMPLETO",
    description:
      "Explore todos os recursos, gerencie integrantes e ajuste o workspace.",
    icon: ShieldCheck,
  },
];

export function AuthPortal({
  onAuth,
  lightTheme,
  onTheme,
}: {
  onAuth: (role: Role, name: string) => void;
  lightTheme: boolean;
  onTheme: () => void;
}) {
  const motionRef = usePageMotion("demo-selection");
  const [selected, setSelected] = useState<Role>("lead");
  const [effectsPaused, setEffectsPaused] = useState(false);
  const choice = demos.find((demo) => demo.role === selected)!;
  return (
    <main
      ref={motionRef}
      className={`auth-portal demo-portal ${lightTheme ? "auth-light" : ""}`}
    >
      <div className="demo-brand" aria-label="FlowTask">
        <span className="brand-mark" aria-hidden="true">
          <span />
          <span />
        </span>
        <strong>FlowTask</strong>
        <span className="demo-brand-caption">WORKSPACE DEMO</span>
      </div>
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
        <EnergyCircuits paused={effectsPaused} />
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
        onClick={() => setEffectsPaused((value) => !value)}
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
      <aside className="auth-intro demo-entry-intro">
        <p className="eyebrow">Do primeiro passo à próxima entrega</p>
        <h2>
          Menos ruído.
          <br />
          Mais trabalho
          <br />
          <em>em movimento.</em>
        </h2>
        <p>
          Um projeto, três perspectivas. Descubra como cada pessoa contribui
          para o trabalho seguir em frente.
        </p>
        <div className="demo-workflow" aria-label="Fluxo do trabalho">
          <span>Planejar</span>
          <ArrowRight size={14} aria-hidden="true" />
          <span>Construir</span>
          <ArrowRight size={14} aria-hidden="true" />
          <span>Entregar</span>
        </div>
      </aside>
      <section className="demo-selector" aria-labelledby="demo-heading">
        <div className="demo-heading auth-heading">
          <p className="demo-eyebrow">
            <span /> DEMONSTRAÇÃO INTERATIVA
          </p>
          <h1 id="demo-heading">
            Seu jeito de
            <br />
            explorar o FlowTask.
          </h1>
          <p className="demo-description">
            Escolha uma perspectiva e entre no workspace. Sem cadastro, sem
            senha.
          </p>
        </div>
        <form
          className="demo-selection-form"
          onSubmit={(event) => {
            event.preventDefault();
            onAuth(choice.role, choice.name);
          }}
        >
          <fieldset className="demo-choices">
            <legend>Selecione um perfil</legend>
            {demos.map((demo) => {
              const Icon = demo.icon;
              return (
                <label
                  key={demo.role}
                  className={`demo-choice ${selected === demo.role ? "is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="demo-role"
                    value={demo.role}
                    aria-labelledby={`demo-role-${demo.role}`}
                    aria-describedby={`demo-description-${demo.role}`}
                    checked={selected === demo.role}
                    onChange={() => setSelected(demo.role)}
                  />
                  <span className="demo-choice-content">
                    <span className="demo-choice-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="demo-choice-copy">
                      <span className="demo-choice-eyebrow">
                        {demo.eyebrow}
                      </span>
                      <strong id={`demo-role-${demo.role}`}>
                        {demo.label}
                      </strong>
                      <span id={`demo-description-${demo.role}`}>
                        {demo.description}
                      </span>
                    </span>
                    <span className="demo-choice-check" aria-hidden="true">
                      {selected === demo.role && <Check size={13} />}
                    </span>
                  </span>
                </label>
              );
            })}
          </fieldset>
          <button className="demo-enter" type="submit">
            Explorar como {choice.label}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
        <p className="demo-local-note">
          <Layers3 size={15} aria-hidden="true" />
          <span>
            Ambiente demonstrativo. As alterações ficam apenas neste navegador.
          </span>
        </p>
      </section>
    </main>
  );
}
