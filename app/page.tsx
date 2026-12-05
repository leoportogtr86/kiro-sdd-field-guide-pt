"use client";

import { useMemo, useState } from "react";

type ExplorerItem = {
  path: string;
  kind: string;
  purpose: string;
  guidance: string;
  example: string;
};

const explorerItems: ExplorerItem[] = [
  {
    path: ".kiro/specs/<feature>/requirements.md",
    kind: "SPEC · FASE 01",
    purpose: "Histórias de usuário e critérios de aceitação verificáveis.",
    guidance: "Defina comportamento observável, restrições e casos-limite antes de discutir implementação.",
    example: "WHEN o token expirar, THE API SHALL retornar 401 sem expor detalhes internos.",
  },
  {
    path: ".kiro/specs/<feature>/design.md",
    kind: "SPEC · FASE 02",
    purpose: "Arquitetura, contratos, componentes, modelos de dados e decisões técnicas.",
    guidance: "Conecte cada decisão aos requisitos e registre alternativas descartadas quando o trade-off for relevante.",
    example: "API Gateway → Lambda Authorizer → serviço de identidade → tabela de sessões.",
  },
  {
    path: ".kiro/specs/<feature>/tasks.md",
    kind: "SPEC · FASE 03",
    purpose: "Plano executável, incremental e rastreável até requisitos e design.",
    guidance: "Quebre por resultados verificáveis; cada tarefa deve caber em uma revisão e declarar como será validada.",
    example: "- [ ] 3.2 Implementar rotação; validar propriedades 2.1, 2.3 e teste de concorrência.",
  },
  {
    path: ".kiro/steering/product.md",
    kind: "STEERING · ALWAYS",
    purpose: "Visão do produto, usuários, valor, limites e linguagem de domínio.",
    guidance: "Mantenha curto e estável. É o porquê que deve orientar toda decisão do agente.",
    example: "O produto reduz o tempo de resposta de equipes de suporte B2B sem automatizar decisões sensíveis.",
  },
  {
    path: ".kiro/steering/tech.md",
    kind: "STEERING · ALWAYS",
    purpose: "Stack, versões, restrições, padrões de segurança e comandos de qualidade.",
    guidance: "Declare preferências e proibições explícitas; não transforme o arquivo em documentação genérica da stack.",
    example: "Node 22, TypeScript strict, PostgreSQL; nunca acessar o banco fora da camada repository.",
  },
  {
    path: ".kiro/steering/structure.md",
    kind: "STEERING · ALWAYS",
    purpose: "Organização, fronteiras arquiteturais, imports e convenções de nomes.",
    guidance: "Inclua exemplos reais e explique onde novas responsabilidades devem viver.",
    example: "features/<domínio>/{application,domain,infrastructure}; imports sempre apontam para interfaces.",
  },
  {
    path: ".kiro/steering/testing.md",
    kind: "STEERING · FILE MATCH",
    purpose: "Padrões de teste carregados somente quando arquivos de teste são trabalhados.",
    guidance: "Use frontmatter com fileMatchPattern para preservar contexto e reduzir ruído.",
    example: "inclusion: fileMatch · fileMatchPattern: [\"**/*.test.*\", \"**/*.spec.*\"]",
  },
  {
    path: ".kiro/hooks/quality-gates.json",
    kind: "HOOK · AUTOMATION",
    purpose: "Automação orientada a eventos para formatar, testar, validar ou bloquear ações.",
    guidance: "Prefira comandos determinísticos para gates; use ações de agente quando o julgamento contextual for necessário.",
    example: "PostFileSave em \\.ts$ → npm run lint; PreToolUse → bloquear operações fora do escopo.",
  },
  {
    path: ".kiro/settings/mcp.json",
    kind: "MCP · WORKSPACE",
    purpose: "Ferramentas externas específicas do projeto via Model Context Protocol.",
    guidance: "Use variáveis de ambiente, servidores confiáveis e menor privilégio. Nunca versione credenciais.",
    example: "mcpServers.aws-docs.command = npx; args = [\"-y\", \"@aws/aws-documentation-mcp-server\"]",
  },
  {
    path: ".kiro/settings/sandbox.json",
    kind: "SANDBOX · PROJECT",
    purpose: "Limites de sistema operacional e rede para comandos do agente e, opcionalmente, servidores MCP stdio.",
    guidance: "Comece com rede bloqueada, abra somente hosts necessários e mantenha permissões deny para operações que nunca devem executar.",
    example: "enabled: true · networkAccess: DEFAULT_BLOCKED · mcpSandboxing: true",
  },
  {
    path: ".kiro/agents/architect.md",
    kind: "AGENT · WORKSPACE",
    purpose: "Persona especializada com ferramentas, MCP e permissões explícitas.",
    guidance: "Crie agentes para responsabilidades recorrentes, não para cada tarefa. O padrão de segurança é ask.",
    example: "description: Revisor de arquitetura · tools: [read, web] · shell write negados.",
  },
  {
    path: ".kiro/skills/pr-review/SKILL.md",
    kind: "SKILL · ON DEMAND",
    purpose: "Workflow portátil ativado progressivamente por nome e descrição.",
    guidance: "Mantenha o SKILL.md operacional; mova material extenso para references/ e tarefas determinísticas para scripts/.",
    example: "name: pr-review · description: Revisar PRs por segurança, qualidade e cobertura.",
  },
  {
    path: ".kiro/prompts/release.md",
    kind: "PROMPT · REUSABLE",
    purpose: "Prompt local, parametrizável, versionável e invocável como slash command no CLI V3.",
    guidance: "Use para uma solicitação reutilizável; prefira Workflow quando o processo exige múltiplas etapas, agentes ou gates.",
    example: "Prepare a release de {{version}}: changelog, migrações, riscos e rollback.",
  },
  {
    path: ".kiro/workflows/feature-pipeline.workflow.yaml",
    kind: "WORKFLOW · MULTI-AGENT",
    purpose: "Plano reutilizável de múltiplas etapas, agentes, dependências e pontos de revisão.",
    guidance: "Separe contexto por etapa, declare entregas explícitas e insira gates humanos onde uma decisão muda risco ou escopo.",
    example: "investigate → design → implement → independent-review → publish-pr",
  },
];

const navItems = [
  ["start", "01", "Comece aqui"],
  ["sdd", "02", "SDD na prática"],
  ["anatomy", "03", "Anatomia .kiro"],
  ["specs", "04", "Specs profundas"],
  ["steering", "05", "Steering"],
  ["automation", "06", "Automação"],
  ["agents", "07", "Agentes & MCP"],
  ["playbooks", "08", "Playbooks"],
  ["checklist", "09", "Checklist"],
];

const sourceLinks = [
  ["Primeiro projeto", "https://kiro.dev/docs/getting-started/first-project/"],
  ["Boas práticas de Specs", "https://kiro.dev/docs/specs/best-practices/"],
  ["Markdown Review", "https://kiro.dev/docs/ide/editor/markdown-review/"],
  ["Steering", "https://kiro.dev/docs/steering/"],
  ["Hooks", "https://kiro.dev/docs/hooks/"],
  ["Gatilhos de Hooks", "https://kiro.dev/docs/hooks/types/"],
  ["Compactação", "https://kiro.dev/docs/compaction/"],
  ["Kiro para VS Code", "https://kiro.dev/docs/extensions/vscode/"],
  ["Desenvolvimento remoto no IDE", "https://kiro.dev/docs/ide/remote-development/"],
  ["Skills", "https://kiro.dev/docs/skills/"],
  ["Powers", "https://kiro.dev/docs/powers/"],
  ["Workflows", "https://kiro.dev/docs/workflows/"],
  ["Sandbox local", "https://kiro.dev/docs/sandbox/"],
  ["Memory", "https://kiro.dev/docs/memory/"],
  ["Agent harness do CLI", "https://kiro.dev/docs/cli/agent-harness/"],
  ["Enterprise Management", "https://kiro.dev/docs/enterprise/enterprise-management/"],
  ["Configuração MCP", "https://kiro.dev/docs/mcp/configuration/"],
  ["Escopos de configuração", "https://kiro.dev/docs/cli/chat/configuration/"],
  ["Configuration Sync", "https://kiro.dev/docs/web/cloud-configuration/"],
  ["Agentes customizados", "https://kiro.dev/docs/custom-agents/"],
  ["Sub-agentes", "https://kiro.dev/docs/chat/subagents/"],
  ["Workspaces multi-root", "https://kiro.dev/docs/editor/multi-root-workspaces/"],
  ["Changelog do Kiro", "https://kiro.dev/changelog/"],
];

function Dot({ color = "violet" }: { color?: "violet" | "orange" | "green" }) {
  return <span className={`dot dot-${color}`} aria-hidden="true" />;
}

function Tag({ children, tone = "violet" }: { children: React.ReactNode; tone?: "violet" | "orange" | "green" | "neutral" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(explorerItems[0]);
  const [query, setQuery] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [copied, setCopied] = useState(false);

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return explorerItems.filter((item) =>
      [item.path, item.kind, item.purpose, item.guidance, item.example].join(" ").toLowerCase().includes(normalized),
    ).slice(0, 6);
  }, [query]);

  async function copyTree() {
    const tree = explorerItems.map((item) => item.path).join("\n");
    await navigator.clipboard.writeText(tree);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">K</div>
          <div>
            <strong>KIRO / SDD</strong>
            <span>FIELD GUIDE · PT-BR</span>
          </div>
        </div>
        <nav aria-label="Capítulos do guia">
          {navItems.map(([id, number, label], index) => (
            <a key={id} href={`#${id}`} className={index === 0 ? "active" : ""} onClick={() => setMobileNav(false)}>
              <span>{number}</span>{label}
            </a>
          ))}
        </nav>
        <div className="sidebar-status">
          <div><Dot color="green" /> REVISADO EM 25 NOV 2026</div>
          <p>Baseado na documentação oficial atual do Kiro.</p>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Abrir capítulos" aria-expanded={mobileNav}>☰</button>
          <div className="breadcrumbs"><span>~/workspace</span> / <strong>.kiro</strong> / guide</div>
          <div className="search-wrap">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar arquivo ou conceito…" aria-label="Buscar no guia" />
            <kbd>⌘ K</kbd>
            {query && (
              <div className="search-results">
                {searchResults.length ? searchResults.map((item) => (
                  <button key={item.path} onClick={() => { setSelectedFile(item); setQuery(""); document.querySelector("#anatomy")?.scrollIntoView({ behavior: "smooth" }); }}>
                    <code>{item.path}</code><span>{item.purpose}</span>
                  </button>
                )) : <p>Nenhum conceito encontrado.</p>}
              </div>
            )}
          </div>
          <a className="docs-link" href="https://kiro.dev/docs/" target="_blank" rel="noreferrer">DOCS OFICIAIS ↗</a>
        </header>

        <section className="hero" id="start">
          <div className="eyebrow"><Dot color="orange" /> GUIA DE CAMPO PARA ENGENHARIA DE SOFTWARE</div>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>Domine o Kiro.<br /><span>Projete antes de codar.</span></h1>
              <p className="hero-lead">Um mapa operacional para transformar intenção em software verificável com <strong>Spec-Driven Development</strong> — da primeira história de usuário à última tarefa validada.</p>
              <div className="hero-actions">
                <a href="#sdd" className="primary-button">INICIAR A TRILHA <span>→</span></a>
                <a href="#anatomy" className="secondary-button">EXPLORAR .KIRO</a>
              </div>
              <div className="hero-meta">
                <span><strong>9</strong> capítulos</span>
                <span><strong>14</strong> artefatos</span>
                <span><strong>3</strong> playbooks</span>
              </div>
            </div>
            <div className="ide-window" aria-label="Fluxo do Kiro em uma interface de IDE">
              <div className="ide-titlebar"><span className="window-dots">● ● ●</span><strong>auth-session.spec</strong><span>KIRO</span></div>
              <div className="ide-body">
                <div className="mini-explorer">
                  <small>EXPLORER</small>
                  <p>⌄ .kiro</p><p className="indent">⌄ specs</p><p className="indent2 selected">requirements.md</p><p className="indent2">design.md</p><p className="indent2">tasks.md</p><p className="indent">› steering</p><p className="indent">› hooks</p>
                </div>
                <div className="mini-editor">
                  <div className="tabline"><span className="active-tab">requirements.md</span><span>design.md</span><span>tasks.md</span></div>
                  <pre><span className="line-no">01</span> <b># Requirement 2 — Sessão segura</b>{"\n"}<span className="line-no">02</span>{"\n"}<span className="line-no">03</span> <em>WHEN</em> a sessão expirar,{"\n"}<span className="line-no">04</span> <em>THE API SHALL</em> invalidar o token{`\n`}<span className="line-no">05</span> em até <strong>500 ms</strong>.{`\n`}{`\n`}<span className="line-no">07</span> <span className="comment">// aceite: observável e testável</span></pre>
                  <div className="agent-bar"><Dot color="violet" /><span>Kiro analisou 6 requisitos</span><strong>PROSSEGUIR AO DESIGN →</strong></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter" id="sdd">
          <div className="section-heading">
            <div><span>02 / MODELO MENTAL</span><h2>SDD não é documentação.<br />É o sistema operacional da decisão.</h2></div>
            <p>O código deixa de ser o primeiro artefato. Requisitos, design e tarefas formam um contrato vivo que guia implementação, revisão e verificação.</p>
          </div>
          <div className="flow-grid">
            <article className="flow-card active"><span>01</span><Tag tone="orange">INTENT</Tag><h3>Requirements</h3><p>Defina o que deve acontecer, para quem, sob quais condições e como saberemos que funcionou.</p><code>requirements.md</code><strong>O QUÊ + POR QUÊ</strong></article>
            <article className="flow-card"><span>02</span><Tag>ARCHITECTURE</Tag><h3>Design</h3><p>Converta comportamento em componentes, fluxos, contratos, dados, riscos e decisões técnicas.</p><code>design.md</code><strong>COMO + TRADE-OFFS</strong></article>
            <article className="flow-card"><span>03</span><Tag tone="green">EXECUTION</Tag><h3>Tasks</h3><p>Fatie o design em incrementos rastreáveis, pequenos o bastante para implementar e verificar.</p><code>tasks.md</code><strong>ORDEM + EVIDÊNCIA</strong></article>
          </div>
          <div className="principles-grid">
            <article><b>01</b><h3>Convergir antes de construir</h3><p>Use perguntas e análise de requisitos para remover ambiguidade cara enquanto ainda é texto.</p></article>
            <article><b>02</b><h3>Rastrear cada decisão</h3><p>Requisitos apontam para design; tarefas apontam para ambos; testes demonstram o aceite.</p></article>
            <article><b>03</b><h3>Executar em fatias verificáveis</h3><p>Cada tarefa termina com evidência: build, teste, propriedade, contrato ou observação.</p></article>
            <article><b>04</b><h3>Manter os artefatos vivos</h3><p>Se a implementação revela um fato novo, atualize a spec antes de continuar.</p></article>
          </div>
          <div className="decision-strip">
            <span>USE FEATURE SPEC</span><p>Capacidade nova, domínio complexo, múltiplos serviços ou alto custo de erro.</p>
            <span>USE BUG SPEC</span><p>Defeito com comportamento a preservar, causa incerta ou risco de regressão.</p>
            <span>USE QUICK SPEC</span><p>Escopo conhecido e baixo risco — requisitos, design e tarefas são gerados em uma passagem após perguntas de clarificação.</p>
          </div>
          <div className="scope-note"><strong>AGENT ARTIFACTS · IDE 1.1</strong><p>Documentos, diagramas, código e imagens produzidos pelo agente podem virar artefatos duráveis: abra a prévia na conversa, revise o conteúdo completo ao lado do chat no Agent Focus e retorne a ele pelo painel de contexto. Use artefatos para resultados de trabalho; mantenha requisitos, design e tarefas versionados em <code>.kiro/specs/</code> como contrato do SDD.</p></div>
        </section>

        <section className="chapter anatomy-section" id="anatomy">
          <div className="section-heading compact">
            <div><span>03 / FILE SYSTEM</span><h2>A anatomia da <code>.kiro</code></h2></div>
            <button className="copy-button" onClick={copyTree}>{copied ? "COPIADO ✓" : "COPIAR MAPA"}</button>
          </div>
          <div className="explorer-lab">
            <div className="full-explorer">
              <div className="panel-label">WORKSPACE / .KIRO</div>
              <div className="tree-root">⌄ <strong>.kiro/</strong></div>
              {explorerItems.map((item) => (
                <button key={item.path} className={selectedFile.path === item.path ? "selected" : ""} onClick={() => setSelectedFile(item)}>
                  <span>└─</span><code>{item.path.replace(".kiro/", "")}</code>
                </button>
              ))}
            </div>
            <div className="file-inspector">
              <div className="inspector-top"><Tag tone={selectedFile.kind.includes("SPEC") ? "orange" : "violet"}>{selectedFile.kind}</Tag><span>TRACKED IN GIT</span></div>
              <h3>{selectedFile.path}</h3>
              <p className="file-purpose">{selectedFile.purpose}</p>
              <div className="inspector-block"><span>COMO USAR BEM</span><p>{selectedFile.guidance}</p></div>
              <div className="inspector-block code"><span>EXEMPLO</span><code>{selectedFile.example}</code></div>
              <div className="inspector-footer"><span><Dot color="green" /> Workspace scope</span><a href="#checklist">VALIDAR NO CHECKLIST →</a></div>
            </div>
          </div>
          <div className="scope-note"><strong>MONOREPO & MULTI-ROOT</strong><p>Cada raiz pode ter sua própria <code>.kiro</code>. Specs, steering e hooks aparecem unificados no painel, mas regras condicionais e eventos de arquivo respeitam a raiz que os definiu.</p></div>
        </section>

        <section className="chapter" id="specs">
          <div className="scope-note"><strong>SPECS NO VS CODE E EM AMBIENTES REMOTOS</strong><p>A extensão oficial para VS Code lê a pasta <code>.kiro</code> do workspace e permite abrir specs e executar tarefas individuais pelo CodeLens. No Kiro IDE 1.5.11, você também pode abrir o projeto em um host Linux via SSH ou em um Dev Container. Use Open in IDE para continuar uma sessão cloud em uma janela própria, com o agente já conectado. Execute os testes de aceite no ambiente em que o projeto está aberto.</p></div>
          <div className="section-heading">
            <div><span>04 / DEEP DIVE</span><h2>Specs que resistem à implementação</h2></div>
            <p>Uma boa spec reduz graus de liberdade onde consistência importa e preserva escolhas onde a implementação ainda precisa explorar.</p>
          </div>
          <div className="artifact-stack">
            <article>
              <div className="artifact-index">01</div><div><Tag tone="orange">requirements.md</Tag><h3>Escreva comportamento, não solução</h3><p>Combine histórias de usuário com critérios em linguagem EARS. Nomeie atores, gatilhos, estado, resposta e limites mensuráveis.</p></div>
              <div className="do-dont"><span>✓ “WHEN o upload exceder 10 MB, THE SYSTEM SHALL…”</span><span>× “Criar uma Lambda para validar arquivos.”</span></div>
            </article>
            <article>
              <div className="artifact-index">02</div><div><Tag>design.md</Tag><h3>Feche decisões que mudam o sistema</h3><p>Documente arquitetura, fronteiras, interfaces, modelos, sequências, erros, observabilidade, migração e riscos.</p></div>
              <div className="do-dont"><span>✓ Contratos, estados, falhas e alternativas</span><span>× Catálogo de classes sem justificativa</span></div>
            </article>
            <article>
              <div className="artifact-index">03</div><div><Tag tone="green">tasks.md</Tag><h3>Crie uma fila de evidências</h3><p>Ordene dependências, referencie requisitos e acrescente a validação esperada. Evite tarefas horizontais gigantes.</p></div>
              <div className="do-dont"><span>✓ “Implementar + testar rotação (Req 2.1, 2.3)”</span><span>× “Fazer backend”</span></div>
            </article>
          </div>
          <div className="review-gates">
            <h3>Gates antes de avançar</h3>
            <div><span>REQ → DESIGN</span><p>Sem ambiguidades críticas, critérios observáveis, NFRs explícitos e casos-limite relevantes.</p></div>
            <div><span>DESIGN → TASKS</span><p>Fronteiras, dados, contratos, riscos, migração e estratégia de testes entendidos.</p></div>
            <div><span>TASKS → CODE</span><p>Dependências ordenadas, tarefas pequenas, rastreabilidade e definição de pronto por incremento.</p></div>
          </div>
          <div className="scope-note"><strong>EXECUÇÃO DE SPECS · CLI V3</strong><p>Use <code>/spec run</code> para abrir a visão dedicada de execução, acompanhar o progresso em tempo real e escolher o escopo de tarefas antes de iniciar. Nos checkpoints de fase, a revisão permite comentar linhas do documento e enviar as observações como uma solicitação única de revisão.</p></div>
          <div className="scope-note"><strong>MARKDOWN REVIEW · IDE 1.3</strong><p>Abra qualquer arquivo <code>.md</code> do workspace como documento renderizado, anote trechos exatos e envie todos os comentários ao Kiro em um único lote. Em Specs, requisitos, design, tarefas e bugfix preservam o contexto do conjunto; use o mesmo fluxo para ADRs, READMEs e runbooks.</p></div>
        </section>

        <section className="chapter" id="steering">
          <div className="section-heading">
            <div><span>05 / PERSISTENT CONTEXT</span><h2>Steering: contexto certo,<br />na hora certa.</h2></div>
            <p>Steering transforma conhecimento tácito em instrução versionada. O segredo não é carregar tudo: é escolher o modo de inclusão adequado.</p>
          </div>
          <div className="mode-table">
            <div className="table-head"><span>MODO</span><span>QUANDO CARREGA</span><span>USE PARA</span><span>CUSTO DE CONTEXTO</span></div>
            <div><Tag tone="orange">always</Tag><p>Toda interação</p><p>produto, stack, estrutura, segurança essencial</p><b>ALTO · MANTENHA CURTO</b></div>
            <div><Tag>fileMatch</Tag><p>Arquivo corresponde ao padrão</p><p>testes, APIs, componentes, infraestrutura</p><b>MÉDIO · PRECISO</b></div>
            <div><Tag tone="green">auto</Tag><p>Pedido corresponde à descrição</p><p>domínios extensos ativados por intenção</p><b>BAIXO · SOB DEMANDA</b></div>
            <div><Tag tone="neutral">manual</Tag><p>Referência explícita ou slash command</p><p>runbooks, migrações, troubleshooting</p><b>MÍNIMO · CONTROLADO</b></div>
          </div>
          <div className="steering-code">
            <div><span>testing-standards.md</span><button aria-label="Exemplo somente leitura">READ ONLY</button></div>
            <pre><i>---</i>{`\n`}inclusion: <strong>fileMatch</strong>{`\n`}fileMatchPattern:{`\n`}  - <em>&quot;**/*.test.*&quot;</em>{`\n`}  - <em>&quot;**/*.spec.*&quot;</em>{`\n`}<i>---</i>{`\n\n`}# Testing contract{`\n`}Prefer property tests for invariants.{`\n`}Keep integration tests at service boundaries.{`\n`}Never mock the domain model.</pre>
            <p><strong>TIP:</strong> use <code>#[[file:path]]</code> em todas as superfícies; no CLI V3, selecione uma linha, um intervalo ou liste uma pasta com <code>#[[folder:path]]</code>. O conteúdo é resolvido quando o Steering carrega e respeita a política de leitura da sessão.</p>
          </div>
          <div className="scope-note"><strong>AGENTS.MD HIERÁRQUICO</strong><p>No IDE atual e no CLI v3, arquivos <code>AGENTS.md</code> podem viver em qualquer nível da árvore. O Kiro carrega as instruções aplicáveis ao diretório trabalhado como contexto de steering, permitindo regras locais para serviços, pacotes e domínios sem inflar o contexto global.</p></div>
        </section>

        <section className="chapter" id="automation">
          <div className="scope-note"><strong>HOOKS E COMPACTAÇÃO · CLI 3.6 / V3</strong><p><code>SubagentStop</code> pode pedir uma verificação adicional ao subagente antes de devolver seu resultado. Quando a saída de um Hook passa de 3.000 caracteres, o CLI salva o conteúdo completo e informa ao agente o caminho do arquivo. Ao compactar manualmente, use <code>/compact Preserve as decisões da spec e os testes pendentes</code> para orientar apenas aquele resumo.</p></div>
          <div className="section-heading">
            <div><span>06 / AUTOMATION LAYER</span><h2>Hooks, Skills, Powers e Workflows</h2></div>
            <p>Quatro mecanismos com responsabilidades diferentes. Escolher o errado cria custo, ruído ou automação frágil.</p>
          </div>
          <div className="mechanism-grid">
            <article><div className="big-icon orange">↯</div><Tag tone="orange">EVENT-DRIVEN</Tag><h3>Hooks</h3><p>Reagem a eventos: prompt, ferramenta, arquivo, tarefa, permissão, encerramento e compactação.</p><ul><li><code>PreToolUse</code> pode reescrever inputs e decidir allow, ask ou deny</li><li><code>PermissionRequest</code> responde a uma aprovação pendente</li><li>Um deny de qualquer Hook sempre prevalece</li></ul><code>.kiro/hooks/*.json</code></article>
            <article><div className="big-icon violet">◆</div><Tag>PROGRESSIVE</Tag><h3>Skills</h3><p>Pacotes portáteis de instruções, referências, scripts e assets carregados somente quando relevantes.</p><ul><li>Descrição decide ativação</li><li>SKILL.md é operacional</li><li>Scripts para passos determinísticos</li></ul><code>.kiro/skills/*/SKILL.md</code></article>
            <article><div className="big-icon green">⌁</div><Tag tone="green">INTEGRATED</Tag><h3>Powers</h3><p>Bundles de expertise que combinam POWER.md, ferramentas MCP e steering específico de uma tecnologia.</p><ul><li>Ativação dinâmica</li><li>Suporta o formato aberto Agent Plugin</li><li>Instale apenas fontes confiáveis</li></ul><code>POWER.md + mcp.json + steering/</code></article>
          </div>
          <div className="hook-pipeline">
            <div><span>PROMPT SUBMIT</span><b>→</b><p>anexa contexto ou bloqueia</p></div>
            <div><span>PRE TOOL USE</span><b>→</b><p>valida permissão e escopo</p></div>
            <div><span>POST FILE SAVE</span><b>→</b><p>lint, format, teste focal</p></div>
            <div><span>POST TASK</span><b>→</b><p>verifica aceite e regressão</p></div>
          </div>
          <div className="scope-note"><strong>ESCOPO GLOBAL</strong><p>Hooks em <code>~/.kiro/hooks/</code> podem valer para todos os workspaces e são executados junto aos hooks locais no IDE atual e no CLI v3. Mantenha gates específicos e evite duplicar a mesma automação nos dois escopos.</p></div>
          <div className="scope-note"><strong>CONFIGURATION SYNC</strong><p>O Kiro Web agora pode sincronizar Steering, agentes customizados, Hooks, Skills, Powers e servidores MCP compatíveis da configuração pessoal. A cópia na nuvem pode ser aplicada a novas sessões locais do IDE e CLI sem gravar nem substituir arquivos em <code>~/.kiro</code>; mantenha a pasta local como fonte de verdade quando precisar preservar a configuração em disco.</p></div>
          <div className="scope-note"><strong>WORKFLOWS · OPT-IN</strong><p>Receitas em <code>.kiro/workflows/</code> executam planos multiagente reutilizáveis no IDE, CLI V3 e Web. Cada etapa roda em uma sessão isolada, recebe apenas o contexto entregue pelas etapas anteriores e pode pausar para revisão. No IDE 1.3, use <code>/workflow-run</code> para escolher uma receita salva, preencher entradas e iniciar o run diretamente do chat.</p></div>
          <div className="scope-note"><strong>CONTEXTO APÓS COMPACTION</strong><p>Depois de compactar uma conversa, o IDE recarrega Skills e arquivos de Steering solicitados explicitamente. Use Hooks Pre/PostCompact para preservar evidências que a sumarização não pode perder, mas mantenha regras duráveis em Steering e procedimentos reutilizáveis em Skills.</p></div>
        </section>

        <section className="chapter" id="agents">
          <div className="section-heading">
            <div><span>07 / TOOLING & GOVERNANCE</span><h2>Agentes especializados,<br />ferramentas sob controle.</h2></div>
            <p>Agentes definem responsabilidade e permissões. MCP traz ferramentas externas. Use ambos com escopo mínimo, segredos fora do repositório e políticas explícitas.</p>
          </div>
          <div className="agent-layout">
            <div className="agent-profile">
              <div className="profile-head"><div className="agent-avatar">A</div><div><Tag>architect.md</Tag><h3>Architecture Reviewer</h3></div></div>
              <p>Analisa aderência a requisitos, fronteiras, riscos e consequências operacionais. Não altera arquivos.</p>
              <div className="permission-row"><span>read</span><b className="allow">ALLOW</b></div>
              <div className="permission-row"><span>web</span><b className="allow">ALLOW</b></div>
              <div className="permission-row"><span>shell</span><b className="ask">ASK</b></div>
              <div className="permission-row"><span>write</span><b className="deny">DENY</b></div>
            </div>
            <div className="governance-list">
              <article><span>01</span><div><h3>Ferramenta ≠ autoridade</h3><p>Ter acesso a um MCP não implica autoaprovação. Separe disponibilidade de permissão por operação.</p></div></article>
              <article><span>02</span><div><h3>Segredos por ambiente</h3><p>Use <code>${`{VAR}`}</code>, aprove variáveis necessárias e nunca grave tokens em <code>mcp.json</code>.</p></div></article>
              <article><span>03</span><div><h3>Workspace vence global</h3><p>Configuração do projeto deve prevalecer quando o mesmo servidor ou convenção precisa de escopo local.</p></div></article>
              <article><span>04</span><div><h3>Contexto progressivo</h3><p>Evite conectar tudo sempre. Skills e Powers reduzem o contexto inicial e ativam expertise sob demanda.</p></div></article>
              <article><span>05</span><div><h3>Sub-agentes isolados</h3><p>Delegue análise, implementação ou revisão em paralelo. Cada sub-agente tem contexto próprio, mas compartilha workspace, steering, MCP e permissões; limite os agentes disponíveis e confiáveis no orquestrador.</p></div></article>
            </div>
          </div>
          <div className="scope-note"><strong>MCP ATUALIZADO</strong><p>Ferramentas MCP são carregadas sob demanda. O CLI 3.5 também permite que servidores configurados para login organizacional compartilhem uma única autenticação via provedor de identidade; servidores HTTP com client ID emitido pelo proprietário podem usar <code>--oauth-client-id</code>. Confiança, identidade e permissão da ferramenta continuam decisões separadas.</p></div>
          <div className="scope-note"><strong>AMBIENTE ISOLADO · CLI V3</strong><p>Arquivos <code>.env</code> do projeto não são carregados automaticamente em chats, ferramentas ou servidores MCP. Exporte no shell apenas as variáveis necessárias antes de iniciar o Kiro e referencie-as no <code>mcp.json</code>; nunca dependa de carregamento implícito de segredos.</p></div>
          <div className="scope-note"><strong>SANDBOX LOCAL · IDE 1.3 / CLI V3</strong><p>Configure <code>.kiro/settings/sandbox.json</code> para limitar comandos e processos filhos no sistema operacional. A política do projeto só pode apertar uma política global ativa; rede começa bloqueada por padrão e <code>mcpSandboxing</code> pode envolver servidores MCP stdio. Ferramentas de arquivo embutidas e MCP remoto continuam fora desse sandbox e seguem suas próprias permissões.</p></div>
          <div className="scope-note"><strong>MEMORY ≠ STEERING</strong><p>Memory pode aprender comandos, convenções e descobertas entre sessões; no CLI V3, controle leitura e escrita com <code>/memories</code>. Sub-agentes podem receber acesso somente leitura às memórias do agente pai. Regras que precisam valer sempre continuam pertencendo ao Steering versionado.</p></div>
          <div className="scope-note"><strong>CLI 3.x · V3 POR PADRÃO</strong><p>O harness V3 agora é o padrão das sessões interativas e habilita Memory, sandbox, Workflows e o modelo atual de agentes. Use <code>--v2</code> apenas para compatibilidade temporária e planeje a migração de agentes antigos; a experiência Classic e o app desktop do antigo CLI foram aposentados.</p></div>
          <div className="scope-note"><strong>PERMISSÕES E POLÍTICA CENTRAL</strong><p>Supervised, Accept file changes e Approve for me operam depois das regras explícitas de deny, ask e allow. Enterprise Management pode exigir sandbox para comandos e MCP stdio, definir padrões de rede e arquivos e distribuir políticas, Steering, Skills e Powers; o projeto pode apertar limites, mas não relaxar um deny da organização.</p></div>
          <div className="security-banner"><strong>REGRA DE OURO</strong><span>Deny &gt; Ask &gt; Allow</span><p>Quando nenhuma regra corresponde, o padrão seguro é pedir confirmação. Prefira ferramentas somente leitura e caminhos limitados.</p></div>
        </section>

        <section className="chapter" id="playbooks">
          <div className="section-heading">
            <div><span>08 / FIELD PLAYBOOKS</span><h2>Três abordagens completas</h2></div>
            <p>Adapte a profundidade da spec ao risco e à incerteza — nunca ao tamanho aparente do ticket.</p>
          </div>
          <div className="playbook-grid">
            <article><span className="playbook-number">A</span><Tag tone="orange">GREENFIELD</Tag><h3>Nova capacidade</h3><ol><li>Gerar steering fundacional</li><li>Mapear personas e NFRs</li><li>Feature spec completa</li><li>Analisar requisitos</li><li>Design + threat model</li><li>Tarefas verticais</li><li>Executar por task + gate</li></ol><p><strong>Pronto quando:</strong> aceite demonstrável, observabilidade e rollback definidos.</p></article>
            <article><span className="playbook-number">B</span><Tag>LEGACY</Tag><h3>Modernização</h3><ol><li>Indexar e mapear fronteiras</li><li>Steering do comportamento atual</li><li>Bug/feature spec por fatia</li><li>Golden tests primeiro</li><li>Strangler design</li><li>Migrar incrementalmente</li><li>Comparar telemetria</li></ol><p><strong>Pronto quando:</strong> paridade comprovada e rota de rollback exercitada.</p></article>
            <article><span className="playbook-number">C</span><Tag tone="green">HOTFIX</Tag><h3>Correção crítica</h3><ol><li>Congelar comportamento a preservar</li><li>Bug spec e hipótese de causa</li><li>Reprodução mínima</li><li>Design cirúrgico</li><li>Teste de regressão</li><li>Patch mínimo</li><li>Postmortem → steering</li></ol><p><strong>Pronto quando:</strong> causa removida, regressão coberta e risco residual registrado.</p></article>
          </div>
          <div className="prompt-recipes">
            <h3>Prompts que aumentam a qualidade da spec</h3>
            <div><code>REQUIREMENTS</code><p>“Analise ambiguidades, conflitos, estados não definidos e casos-limite. Faça perguntas antes de alterar o documento.”</p></div>
            <div><code>DESIGN</code><p>“Para cada componente, mostre requisito atendido, contrato, falhas, observabilidade e alternativa descartada.”</p></div>
            <div><code>TASKS</code><p>“Reescreva tarefas como fatias verticais, com dependências, referência a requisitos e evidência de conclusão.”</p></div>
            <div><code>VERIFY</code><p>“Compare implementação e spec. Liste divergências por severidade e não corrija nada até eu aprovar.”</p></div>
          </div>
        </section>

        <section className="chapter checklist-section" id="checklist">
          <div className="section-heading">
            <div><span>09 / SHIP CHECK</span><h2>Seu projeto está pronto para SDD?</h2></div>
            <p>Use este checklist em uma revisão de arquitetura ou na definição de pronto da equipe.</p>
          </div>
          <div className="checklist-grid">
            {[
              ["Contexto", "product.md, tech.md e structure.md são curtos, atuais e versionados."],
              ["Requisitos", "Cada comportamento tem critério observável, limites e casos de falha."],
              ["Design", "Contratos, dados, segurança, observabilidade e migração estão explícitos."],
              ["Tarefas", "Itens são pequenos, ordenados, rastreáveis e terminam em evidência."],
              ["Automação", "Hooks têm escopo estreito, timeout e ação adequada ao determinismo."],
              ["Ferramentas", "MCP usa variáveis de ambiente, fontes confiáveis e menor privilégio."],
              ["Agentes", "Responsabilidade, ferramentas e permissões de cada agente são claras."],
              ["Ciclo vivo", "Descobertas durante o código voltam para requirements/design/tasks."],
            ].map(([title, text], index) => <label key={title}><input type="checkbox" /><span className="fake-check">{String(index + 1).padStart(2, "0")}</span><span><strong>{title}</strong>{text}</span></label>)}
          </div>
          <div className="source-panel">
            <div><span>LEITURA OFICIAL</span><h3>Continue na fonte</h3><p>Este guia sintetiza práticas e caminhos de configuração; a documentação do Kiro permanece como referência normativa.</p></div>
            <div className="source-links">{sourceLinks.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}<span>↗</span></a>)}</div>
          </div>
        </section>

        <footer>
          <div className="brand footer-brand"><div className="brand-mark">K</div><div><strong>KIRO / SDD FIELD GUIDE</strong><span>PROJETE · DECIDA · VERIFIQUE</span></div></div>
          <p>Guia independente em português, construído a partir da documentação pública oficial do Kiro. Kiro e AWS são marcas de seus respectivos proprietários.</p>
          <a href="#start">VOLTAR AO TOPO ↑</a>
        </footer>
      </main>
    </div>
  );
}
