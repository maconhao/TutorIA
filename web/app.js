(function () {
  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = "centro_ia_state_v1";

  const defaultState = {
    completedChapters: {},
    examScores: {},
    deletedDoubts: {},
    localDoubts: [],
    tutorConfig: {
      apiUrl: "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      apiKey: "",
      model: "gemini-3.5-flash-lite",
      mode: "explicador",
      contextChapterKey: ""
    },
    tutorMessages: [],
    theme: "dark",
    font: "md",
    lastTab: "trilha"
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? Object.assign({}, defaultState, JSON.parse(raw)) : Object.assign({}, defaultState);
    } catch (_) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  const state = loadState();
  if (state.tutorConfig && state.tutorConfig.apiUrl && state.tutorConfig.apiUrl.includes("gemini-2.5-flash")) {
    state.tutorConfig.apiUrl = state.tutorConfig.apiUrl.replace("gemini-2.5-flash", "gemini-3.5-flash-lite");
    if (state.tutorConfig.model === "gemini-2.5-flash") {
      state.tutorConfig.model = "gemini-3.5-flash-lite";
    }
    saveState();
  }

  let currentView = {
    tab: state.lastTab || "trilha",
    chapterKey: null,
    activeExamId: null,
    examSession: null,
    glossaryQuery: "",
    doubtsQuery: "",
    tutorLoading: false,
    tutorError: "",
    showApiKey: false
  };

  const rootEl = document.getElementById("app-root");
  const topbarTitleEl = document.getElementById("topbar-title");
  const backBtnEl = document.getElementById("mobile-back-btn");
  const progressTrackEl = document.getElementById("reading-progress-track");
  const progressBarEl = document.getElementById("reading-progress-bar");
  const sidebarProgressEl = document.getElementById("sidebar-progress");

  function applyPreferences() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-font", state.font);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-theme") === state.theme);
    });
    document.querySelectorAll("[data-set-font]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-font") === state.font);
    });
  }

  function getAllAvailableChapters() {
    const list = [];
    DATA.curriculum.modules.forEach((mod) => {
      if (mod.chapters) {
        mod.chapters.forEach((ch) => {
          list.push({
            key: mod.id + "/" + ch.id,
            moduleId: mod.id,
            moduleNumber: mod.number,
            moduleTitle: mod.title,
            examId: mod.examId || null,
            ...ch
          });
        });
      }
    });
    return list;
  }

  function renderSidebarProgress() {
    const chapters = getAllAvailableChapters();
    const doneCount = chapters.filter((c) => state.completedChapters[c.key]).length;
    const pct = chapters.length ? Math.round((doneCount / chapters.length) * 100) : 0;
    const examsTaken = Object.keys(state.examScores).length;

    sidebarProgressEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;">
        <span>Progresso Atual</span>
        <span>${pct}%</span>
      </div>
      <div class="pbar-outer"><div class="pbar-inner" style="width:${pct}%"></div></div>
      <div style="margin-top:0.45rem;color:var(--text-muted);font-size:0.78rem;">
        ${doneCount}/${chapters.length} aulas concluídas · ${examsTaken} prova(s) aprovada(s)
      </div>
    `;
  }

  function updateNavHighlights() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === currentView.tab);
    });
  }

  function renderMermaidIfPresent() {
    if (!window.mermaid) return;
    const nodes = rootEl.querySelectorAll(".mermaid");
    if (!nodes.length) return;
    try {
      const isDark = state.theme === "dark";
      window.mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? "dark" : "default",
        securityLevel: "strict"
      });
      window.mermaid.run({ nodes });
    } catch (_) {}
  }

  function setTab(tab) {
    currentView.tab = tab;
    currentView.chapterKey = null;
    if (tab !== "provas") {
      currentView.activeExamId = null;
      currentView.examSession = null;
    }
    state.lastTab = tab;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openChapter(chapterKey) {
    currentView.tab = "trilha";
    currentView.chapterKey = chapterKey;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function toggleChapterDone(chapterKey) {
    if (state.completedChapters[chapterKey]) {
      delete state.completedChapters[chapterKey];
    } else {
      state.completedChapters[chapterKey] = Date.now();
    }
    saveState();
    render();
  }

  function renderTrilhaList() {
    topbarTitleEl.textContent = "Centro de Aprendizado de IA";
    backBtnEl.classList.add("hidden");
    progressTrackEl.classList.add("hidden");

    const chapters = getAllAvailableChapters();
    const doneCount = chapters.filter((c) => state.completedChapters[c.key]).length;

    let html = `
      <section class="hero-banner">
        <span class="hero-kicker">Livro Didático & Plataforma Mobile</span>
        <h1>${DATA.curriculum.title}</h1>
        <p>${DATA.curriculum.subtitle}</p>
        <div style="margin-top:0.9rem;display:flex;flex-wrap:wrap;gap:0.5rem;">
          <span class="badge badge-accent">${doneCount} de ${chapters.length} aulas lidas nos módulos liberados</span>
          <span class="badge badge-muted">${DATA.glossary.length} termos PT ↔ EN</span>
        </div>
      </section>
      <div class="module-list">
    `;

    DATA.curriculum.modules.forEach((mod) => {
      const isAvail = mod.status === "available" && mod.chapters && mod.chapters.length > 0;
      const modDone = isAvail
        ? mod.chapters.filter((ch) => state.completedChapters[mod.id + "/" + ch.id]).length
        : 0;
      const bestExam = mod.examId ? state.examScores[mod.examId] : null;

      html += `
        <article class="module-card ${isAvail ? "" : "upcoming"}">
          <div class="module-header">
            <span class="badge ${isAvail ? "badge-accent" : "badge-muted"}">
              Módulo ${mod.number} · ~${mod.estimatedMinutes} min
            </span>
            ${
              isAvail
                ? `<span class="badge ${modDone === mod.chapters.length ? "badge-success" : "badge-muted"}">${modDone}/${mod.chapters.length} concluídos</span>`
                : `<span class="badge badge-muted">Em breve na trilha</span>`
            }
          </div>
          <h2 class="module-title">${mod.title}</h2>
          <div class="module-en">${mod.englishSubtitle}</div>
          <p class="module-summary">${mod.summary}</p>
      `;

      if (isAvail) {
        html += `<div class="chapter-items">`;
        mod.chapters.forEach((ch) => {
          const key = mod.id + "/" + ch.id;
          const isDone = Boolean(state.completedChapters[key]);
          html += `
            <button type="button" class="chapter-row" data-open-chapter="${key}">
              <div class="ch-left">
                <div class="ch-status ${isDone ? "done" : ""}">${isDone ? "✓" : ""}</div>
                <div>
                  <div class="ch-num">${ch.number}</div>
                  <div class="ch-name">${ch.title}</div>
                </div>
              </div>
              <span class="ch-meta">${ch.minutes} min</span>
            </button>
          `;
        });

        if (mod.examId && DATA.exams[mod.examId]) {
          html += `
            <button type="button" class="chapter-row" data-start-exam="${mod.examId}" style="border-style:dashed;">
              <div class="ch-left">
                <div class="ch-status ${bestExam && bestExam.passed ? "done" : ""}">${bestExam && bestExam.passed ? "★" : "?"}</div>
                <div>
                  <div class="ch-num">Avaliação Final</div>
                  <div class="ch-name">Prova Interativa do Módulo ${mod.number}</div>
                </div>
              </div>
              <span class="ch-meta">${bestExam ? "Melhor: " + bestExam.pct + "%" : "10 questões"}</span>
            </button>
          `;
        }
        html += `</div>`;
      } else if (mod.topics) {
        html += `<ul class="upcoming-topics">` + mod.topics.map((t) => `<li>${t}</li>`).join("") + `</ul>`;
      }

      html += `</article>`;
    });

    html += `</div>`;
    rootEl.innerHTML = html;

    rootEl.querySelectorAll("[data-open-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => openChapter(btn.getAttribute("data-open-chapter")));
    });
    rootEl.querySelectorAll("[data-start-exam]").forEach((btn) => {
      btn.addEventListener("click", () => startExam(btn.getAttribute("data-start-exam")));
    });
  }

  function renderChapterReader(chapterKey) {
    const allChapters = getAllAvailableChapters();
    const idx = allChapters.findIndex((c) => c.key === chapterKey);
    const ch = allChapters[idx];
    if (!ch) {
      currentView.chapterKey = null;
      return renderTrilhaList();
    }

    const chapterHtml = DATA.chapters[chapterKey] || "<p>Conteúdo não encontrado.</p>";
    const isDone = Boolean(state.completedChapters[chapterKey]);
    const prevCh = idx > 0 ? allChapters[idx - 1] : null;
    const nextCh = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;

    topbarTitleEl.textContent = `Módulo ${ch.moduleNumber} · ${ch.number}`;
    backBtnEl.classList.remove("hidden");
    progressTrackEl.classList.remove("hidden");

    rootEl.innerHTML = `
      <article class="reader-card">
        <div style="margin-bottom:0.85rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
          <span class="badge badge-accent">Módulo ${ch.moduleNumber} · ${ch.number}</span>
          <span class="badge ${isDone ? "badge-success" : "badge-muted"}">${isDone ? "✓ Aula Concluída" : "⏱ ~" + ch.minutes + " min"}</span>
        </div>
        <div class="prose">${chapterHtml}</div>
      </article>

      <div class="reader-footer">
        <button type="button" class="primary-btn ${isDone ? "done-state" : ""}" id="toggle-done-btn">
          ${isDone ? "✓ Concluído (toque para desmarcar)" : "Marcar Capítulo como Concluído"}
        </button>

        <div class="nav-pair">
          ${
            prevCh
              ? `<button type="button" class="secondary-btn" id="prev-ch-btn">← ${prevCh.number}</button>`
              : `<button type="button" class="secondary-btn" id="back-trilha-btn">← Voltar à Trilha</button>`
          }
          ${
            nextCh
              ? `<button type="button" class="secondary-btn" id="next-ch-btn">Próximo: ${nextCh.number} →</button>`
              : ch.examId
              ? `<button type="button" class="primary-btn" id="go-exam-btn">Fazer Prova do Módulo →</button>`
              : `<button type="button" class="secondary-btn" id="finish-trilha-btn">Concluir Módulo →</button>`
          }
        </div>
      </div>
    `;

    document.getElementById("toggle-done-btn").addEventListener("click", () => toggleChapterDone(chapterKey));
    const prevBtn = document.getElementById("prev-ch-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => openChapter(prevCh.key));
    const backTrilha = document.getElementById("back-trilha-btn");
    if (backTrilha) backTrilha.addEventListener("click", () => { currentView.chapterKey = null; render(); });
    const nextBtn = document.getElementById("next-ch-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.completedChapters[chapterKey] = state.completedChapters[chapterKey] || Date.now();
        saveState();
        openChapter(nextCh.key);
      });
    }
    const goExamBtn = document.getElementById("go-exam-btn");
    if (goExamBtn) {
      goExamBtn.addEventListener("click", () => {
        state.completedChapters[chapterKey] = state.completedChapters[chapterKey] || Date.now();
        saveState();
        startExam(ch.examId);
      });
    }
    const finBtn = document.getElementById("finish-trilha-btn");
    if (finBtn) finBtn.addEventListener("click", () => { currentView.chapterKey = null; render(); });

    renderMermaidIfPresent();
    updateReadingScrollBar();
  }

  function startExam(examId) {
    const exam = DATA.exams[examId];
    if (!exam) return;
    currentView.tab = "provas";
    currentView.chapterKey = null;
    currentView.activeExamId = examId;
    currentView.examSession = {
      qIndex: 0,
      selectedOption: null,
      confirmed: false,
      answers: []
    };
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderExamsTab() {
    backBtnEl.classList.add("hidden");
    progressTrackEl.classList.add("hidden");
    topbarTitleEl.textContent = "Provas de Fim de Módulo";

    if (currentView.activeExamId && currentView.examSession) {
      return renderActiveExam();
    }

    const examList = Object.values(DATA.exams);
    let html = `
      <section class="hero-banner">
        <span class="hero-kicker">Validação de Domínio</span>
        <h1>Provas dos Módulos</h1>
        <p>Teste seu conhecimento sem consulta aqui pelo celular ou computador. Para fazer a <strong>Prova Oral Socrática</strong> aberta (pergunta por pergunta), peça ao seu Tutor no chat: <code>Quero fazer a prova socrática do Módulo 1</code>.</p>
      </section>
      <div class="module-list">
    `;

    examList.forEach((ex) => {
      const record = state.examScores[ex.id];
      html += `
        <article class="module-card">
          <div class="module-header">
            <span class="badge badge-accent">Módulo ${ex.moduleNumber} · ${ex.questions.length} questões</span>
            ${
              record
                ? `<span class="badge ${record.passed ? "badge-success" : "badge-muted"}">Melhor nota: ${record.pct}%</span>`
                : `<span class="badge badge-muted">Nota mínima: ${ex.passingScore}%</span>`
            }
          </div>
          <h2 class="module-title">${ex.title}</h2>
          <p class="module-summary">${ex.description}</p>
          <button type="button" class="primary-btn" data-launch-exam="${ex.id}" style="width:100%;">
            ${record ? "Refazer Prova do Módulo " + ex.moduleNumber : "Iniciar Prova do Módulo " + ex.moduleNumber}
          </button>
        </article>
      `;
    });

    html += `</div>`;
    rootEl.innerHTML = html;

    rootEl.querySelectorAll("[data-launch-exam]").forEach((btn) => {
      btn.addEventListener("click", () => startExam(btn.getAttribute("data-launch-exam")));
    });
  }

  function renderActiveExam() {
    const exam = DATA.exams[currentView.activeExamId];
    const sess = currentView.examSession;

    if (sess.qIndex >= exam.questions.length) {
      const correctCount = sess.answers.filter((a) => a.correct).length;
      const pct = Math.round((correctCount / exam.questions.length) * 100);
      const passed = pct >= exam.passingScore;

      const prevBest = state.examScores[exam.id];
      if (!prevBest || pct >= prevBest.pct) {
        state.examScores[exam.id] = { pct, passed, date: Date.now() };
        saveState();
      }
      renderSidebarProgress();

      const bySkill = {};
      sess.answers.forEach((a) => {
        if (!bySkill[a.subskill]) bySkill[a.subskill] = { total: 0, ok: 0 };
        bySkill[a.subskill].total += 1;
        if (a.correct) bySkill[a.subskill].ok += 1;
      });

      const skillRows = Object.entries(bySkill)
        .map(([sk, val]) => {
          const sp = Math.round((val.ok / val.total) * 100);
          return `
            <div style="margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:600;">
                <span>${sk}</span>
                <span>${val.ok}/${val.total} (${sp}%)</span>
              </div>
              <div class="pbar-outer"><div class="pbar-inner" style="width:${sp}%"></div></div>
            </div>
          `;
        })
        .join("");

      rootEl.innerHTML = `
        <section class="exam-card">
          <span class="badge ${passed ? "badge-success" : "badge-accent"}">
            ${passed ? "★ Aprovado com Domínio Sólido!" : "Continue Revisando"}
          </span>
          <h1 style="margin:0.6rem 0 0.25rem;font-size:1.6rem;">Resultado: ${pct}% (${correctCount}/${exam.questions.length})</h1>
          <p style="color:var(--text-muted);margin-top:0;">
            ${
              passed
                ? "Excelente! Você demonstrou domínio real dos fundamentos deste módulo. Se quiser o desafio máximo sem alternativas, faça também a Prova Oral Socrática no chat!"
                : "Você está no caminho certo! Revise as habilidades abaixo nos capítulos do módulo e tente novamente até superar " + exam.passingScore + "%."
            }
          </p>
          <h3 style="font-size:1rem;margin:1.25rem 0 0.7rem;">Mapa de Domínio por Habilidade</h3>
          ${skillRows}
          <div class="nav-pair" style="margin-top:1.3rem;">
            <button type="button" class="secondary-btn" id="exit-exam-btn">Voltar às Provas</button>
            <button type="button" class="primary-btn" id="retry-exam-btn">Refazer Prova</button>
          </div>
        </section>
      `;

      document.getElementById("exit-exam-btn").addEventListener("click", () => {
        currentView.activeExamId = null;
        currentView.examSession = null;
        render();
      });
      document.getElementById("retry-exam-btn").addEventListener("click", () => startExam(exam.id));
      return;
    }

    const q = exam.questions[sess.qIndex];
    const progressPct = Math.round(((sess.qIndex + 1) / exam.questions.length) * 100);

    let optionsHtml = "";
    q.options.forEach((optText, i) => {
      let cls = "option-btn";
      if (!sess.confirmed && sess.selectedOption === i) cls += " selected";
      if (sess.confirmed) {
        if (i === q.correctIndex) cls += " correct";
        else if (sess.selectedOption === i) cls += " wrong";
      }
      optionsHtml += `
        <button type="button" class="${cls}" data-opt-idx="${i}" ${sess.confirmed ? "disabled" : ""}>
          <strong>${String.fromCharCode(65 + i)}.</strong> ${optText}
        </button>
      `;
    });

    const isCorrect = sess.selectedOption === q.correctIndex;

    rootEl.innerHTML = `
      <section class="exam-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.55rem;">
          <span class="badge badge-accent">Questão ${sess.qIndex + 1} de ${exam.questions.length}</span>
          <span class="badge badge-muted">${q.subskill}</span>
        </div>
        <div class="pbar-outer" style="margin-bottom:1.1rem;"><div class="pbar-inner" style="width:${progressPct}%"></div></div>

        <h2 style="font-size:1.12rem;line-height:1.45;margin:0 0 0.9rem;">${q.question}</h2>

        <div class="option-list">${optionsHtml}</div>

        ${
          sess.confirmed
            ? `
              <div class="feedback-box ${isCorrect ? "ok" : "err"}">
                <strong>${isCorrect ? "✓ Resposta Correta!" : "✕ Quase lá — veja a explicação:"}</strong>
                <p style="margin:0.4rem 0 0;">${q.explanation}</p>
              </div>
              <button type="button" class="primary-btn" id="next-q-btn" style="width:100%;">
                ${sess.qIndex + 1 === exam.questions.length ? "Ver Resultado Final →" : "Próxima Questão →"}
              </button>
            `
            : `
              <div class="nav-pair">
                <button type="button" class="secondary-btn" id="cancel-exam-btn">Sair</button>
                <button type="button" class="primary-btn" id="confirm-q-btn" ${sess.selectedOption === null ? "disabled style='opacity:0.5'" : ""}>
                  Confirmar Resposta
                </button>
              </div>
            `
        }
      </section>
    `;

    rootEl.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sess.selectedOption = Number(btn.getAttribute("data-opt-idx"));
        renderActiveExam();
      });
    });

    const cancelBtn = document.getElementById("cancel-exam-btn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        currentView.activeExamId = null;
        currentView.examSession = null;
        render();
      });
    }

    const confirmBtn = document.getElementById("confirm-q-btn");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        if (sess.selectedOption === null) return;
        sess.confirmed = true;
        sess.answers.push({
          id: q.id,
          subskill: q.subskill,
          correct: sess.selectedOption === q.correctIndex
        });
        renderActiveExam();
      });
    }

    const nextQBtn = document.getElementById("next-q-btn");
    if (nextQBtn) {
      nextQBtn.addEventListener("click", () => {
        sess.qIndex += 1;
        sess.selectedOption = null;
        sess.confirmed = false;
        renderActiveExam();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
  }

  function renderGlossaryTab() {
    backBtnEl.classList.add("hidden");
    progressTrackEl.classList.add("hidden");
    topbarTitleEl.textContent = "Glossário Bilíngue (PT ↔ EN)";

    const q = currentView.glossaryQuery.trim().toLowerCase();
    const filtered = DATA.glossary.filter((item) => {
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.pt.toLowerCase().includes(q) ||
        item.short.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q)
      );
    });

    const cardsHtml = filtered
      .map(
        (t) => `
        <article class="term-card">
          <div class="term-top">
            <span class="term-en">${t.en}</span>
            <span class="term-pron">🔊 ${t.pronunciation}</span>
          </div>
          <div class="term-pt">Tradução conceitual: ${t.pt}</div>
          <p style="margin:0.35rem 0;font-weight:600;font-size:0.93rem;">${t.short}</p>
          <p class="term-detail">${t.detail}</p>
          <div class="term-example"><strong>Exemplo prático:</strong> ${t.example}</div>
        </article>
      `
      )
      .join("");

    rootEl.innerHTML = `
      <section class="hero-banner">
        <span class="hero-kicker">Vocabulário Técnico Internacional</span>
        <h1>Glossário PT-BR ↔ Inglês</h1>
        <p>Entenda o sentido real traduzido para o português e domine o termo original em inglês usado nas ferramentas, documentações, CLIs e APIs.</p>
      </section>
      <input
        type="search"
        class="search-bar"
        id="glossary-search"
        placeholder="Buscar termo em inglês ou português (ex.: Inference, Pesos, Overfitting, API...)"
        value="${currentView.glossaryQuery.replace(/"/g, "&quot;")}"
      />
      <div class="glossary-grid">
        ${cardsHtml || `<p style="color:var(--text-muted);">Nenhum termo encontrado para "${currentView.glossaryQuery}".</p>`}
      </div>
    `;

    const input = document.getElementById("glossary-search");
    input.addEventListener("input", (e) => {
      currentView.glossaryQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderGlossaryTab();
      const newInput = document.getElementById("glossary-search");
      newInput.focus();
      try { newInput.setSelectionRange(pos, pos); } catch (_) {}
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSimpleMarkdown(text) {
    const blocks = [];
    let out = String(text || "").replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
      const idx = blocks.length;
      blocks.push(`<pre><code>${escapeHtml(code.trim())}</code></pre>`);
      return `@@CODE_BLOCK_${idx}@@`;
    });

    out = escapeHtml(out);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    out = out.replace(/\n/g, "<br />");
    out = out.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, i) => blocks[Number(i)]);
    return out;
  }

  function stripHtmlToText(html) {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  }

  function buildTutorSystemPrompt() {
    const cfg = state.tutorConfig || defaultState.tutorConfig;
    const isExamMode = cfg.mode === "prova";

    let basePrompt = isExamMode
      ? "Você é o Examinador Socrático oficial do Centro de Aprendizado de IA (AprendeAI). Avalie o aluno com rigor: faça APENAS UMA pergunta por vez, aguarde a resposta, não entregue a resposta antes de ele tentar, dê feedback direto sobre acertos e lacunas e mantenha um mapa de domínio de 0 a 5."
      : "Você é o Tutor Explicador oficial do Centro de Aprendizado de IA (AprendeAI). Responda sempre em Português (PT-BR) com clareza, profundidade em primeiros princípios, uma analogia concreta do mundo real, explicação técnica acessível debaixo do capô e destaque termos importantes no formato *Tradução Conceitual* (**English Term**). Nunca sonegue respostas quando o aluno tiver uma dúvida.";

    if (cfg.contextChapterKey && DATA.chapters[cfg.contextChapterKey]) {
      const chObj = getAllAvailableChapters().find((c) => c.key === cfg.contextChapterKey);
      const plain = stripHtmlToText(DATA.chapters[cfg.contextChapterKey]).slice(0, 6000);
      basePrompt += `\n\nContexto da aula selecionada (${chObj ? chObj.number + " - " + chObj.title : cfg.contextChapterKey}):\n${plain}`;
    }

    return basePrompt;
  }

  async function sendTutorMessage(userText) {
    const cfg = state.tutorConfig || defaultState.tutorConfig;
    const apiUrl = (cfg.apiUrl || "").trim();
    const apiKey = (cfg.apiKey || "").trim();

    if (!apiUrl) {
      currentView.tutorError = "Informe o Link da API nas configurações acima antes de enviar.";
      renderTutorTab();
      return;
    }

    const history = state.tutorMessages || [];
    history.push({ role: "user", content: userText, ts: Date.now() });
    state.tutorMessages = history;
    saveState();

    currentView.tutorLoading = true;
    currentView.tutorError = "";
    renderTutorTab();

    try {
      const systemPrompt = buildTutorSystemPrompt();
      const isGemini = apiUrl.includes("generativelanguage.googleapis.com");
      let replyText = "";

      if (isGemini) {
        const endpoint = apiKey
          ? apiUrl + (apiUrl.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(apiKey)
          : apiUrl;

        const contents = history.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        }));

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents
          })
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error((data && data.error && data.error.message) || `Erro HTTP ${res.status}`);
        }
        replyText =
          (data.candidates &&
            data.candidates[0] &&
            data.candidates[0].content &&
            data.candidates[0].content.parts &&
            data.candidates[0].content.parts.map((p) => p.text || "").join("")) ||
          "";
      } else {
        const headers = { "Content-Type": "application/json" };
        if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

        const messages = [
          { role: "system", content: systemPrompt },
          ...history.map((m) => ({ role: m.role, content: m.content }))
        ];

        const res = await fetch(apiUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({
            model: (cfg.model || "gpt-4o-mini").trim(),
            messages
          })
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error((data && data.error && data.error.message) || `Erro HTTP ${res.status}`);
        }
        replyText =
          (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) ||
          data.reply ||
          data.response ||
          "";
      }

      if (!replyText) throw new Error("A API respondeu sem texto.");
      history.push({ role: "assistant", content: replyText, ts: Date.now(), questionRef: userText });
      state.tutorMessages = history;
      saveState();
    } catch (err) {
      currentView.tutorError = "Falha ao consultar API: " + (err && err.message ? err.message : String(err));
    } finally {
      currentView.tutorLoading = false;
      renderTutorTab();
    }
  }

  function renderTutorTab() {
    backBtnEl.classList.add("hidden");
    progressTrackEl.classList.add("hidden");
    topbarTitleEl.textContent = "Tutor IA";

    const cfg = Object.assign({}, defaultState.tutorConfig, state.tutorConfig || {});
    state.tutorConfig = cfg;
    const msgs = state.tutorMessages || [];
    const chapters = getAllAvailableChapters();

    const chapterOptions = chapters
      .map(
        (c) =>
          `<option value="${c.key}" ${cfg.contextChapterKey === c.key ? "selected" : ""}>Módulo ${c.moduleNumber} · ${c.number} — ${c.title}</option>`
      )
      .join("");

    const hasConfig = Boolean((cfg.apiUrl || "").trim() && ((cfg.apiKey || "").trim() || !cfg.apiUrl.includes("googleapis.com")));

    const chatHtml = msgs.length
      ? msgs
          .map((m, idx) => {
            if (m.role === "user") {
              return `<div class="chat-msg user">${escapeHtml(m.content).replace(/\n/g, "<br />")}</div>`;
            }
            return `
              <div class="chat-msg assistant">
                <div>${formatSimpleMarkdown(m.content)}</div>
                <div style="margin-top:0.55rem;display:flex;justify-content:flex-end;">
                  <button type="button" class="secondary-btn" data-save-doubt="${idx}" style="padding:0.28rem 0.65rem;font-size:0.75rem;">
                    Salvar no Caderno de Dúvidas
                  </button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div style="color:var(--text-muted);text-align:center;margin:auto;padding:1.5rem 0.5rem;font-size:0.92rem;">
           Configure o <strong>Link da API</strong> e sua <strong>API Key</strong> acima e envie qualquer dúvida sobre IA, código ou sobre os capítulos.
         </div>`;

    rootEl.innerHTML = `
      <details class="module-card" style="margin-bottom:1rem;" ${!hasConfig ? "open" : ""}>
        <summary style="cursor:pointer;font-weight:700;display:flex;justify-content:space-between;align-items:center;">
          <span>⚙️ Configuração da API do Tutor</span>
          <span class="badge ${cfg.apiUrl ? "badge-success" : "badge-muted"}">${cfg.apiUrl ? "Link configurado" : "Configurar"}</span>
        </summary>
        <div class="tutor-config-grid">
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="secondary-btn" id="preset-gemini" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Usar Gemini API</button>
            <button type="button" class="secondary-btn" id="preset-openai" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Usar OpenAI / Compatível</button>
          </div>

          <div>
            <label class="field-label" for="tutor-api-url">Link da API (Endpoint URL)</label>
            <input type="url" class="field-input" id="tutor-api-url" placeholder="https://..." value="${escapeHtml(cfg.apiUrl)}" />
          </div>

          <div>
            <label class="field-label" for="tutor-api-key">Chave da API (API Key — salva só neste aparelho)</label>
            <div style="display:flex;gap:0.4rem;">
              <input type="${currentView.showApiKey ? "text" : "password"}" class="field-input" id="tutor-api-key" placeholder="Cole sua API Key aqui..." value="${escapeHtml(cfg.apiKey)}" />
              <button type="button" class="secondary-btn" id="toggle-key-vis" style="padding:0 0.8rem;font-size:0.8rem;">${currentView.showApiKey ? "Ocultar" : "Ver"}</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
            <div>
              <label class="field-label" for="tutor-model">Modelo</label>
              <input type="text" class="field-input" id="tutor-model" placeholder="gemini-3.5-flash-lite" value="${escapeHtml(cfg.model)}" />
            </div>
            <div>
              <label class="field-label" for="tutor-mode">Modo do Tutor</label>
              <select class="field-select" id="tutor-mode">
                <option value="explicador" ${cfg.mode === "explicador" ? "selected" : ""}>Tutor Explicador</option>
                <option value="prova" ${cfg.mode === "prova" ? "selected" : ""}>Prova Socrática</option>
              </select>
            </div>
          </div>

          <div>
            <label class="field-label" for="tutor-context-ch">Contexto de Aula (opcional)</label>
            <select class="field-select" id="tutor-context-ch">
              <option value="">Livre (sem capítulo específico)</option>
              ${chapterOptions}
            </select>
          </div>
        </div>
      </details>

      <div class="chat-box" id="tutor-chat-box">
        ${chatHtml}
        ${currentView.tutorLoading ? `<div class="chat-msg assistant" style="opacity:0.75;">Pensando...</div>` : ""}
      </div>

      ${
        currentView.tutorError
          ? `<div class="feedback-box err" style="margin-bottom:0.8rem;">${escapeHtml(currentView.tutorError)}</div>`
          : ""
      }

      <div class="chat-composer">
        <textarea class="chat-textarea" id="tutor-input" placeholder="Digite sua dúvida para o Tutor..." ${currentView.tutorLoading ? "disabled" : ""}></textarea>
        <button type="button" class="primary-btn" id="tutor-send-btn" style="height:48px;" ${currentView.tutorLoading ? "disabled" : ""}>
          Enviar
        </button>
      </div>

      ${
        msgs.length
          ? `<div style="display:flex;justify-content:flex-end;margin-top:0.6rem;">
               <button type="button" class="secondary-btn" id="tutor-clear-btn" style="padding:0.35rem 0.75rem;font-size:0.78rem;">Limpar conversa</button>
             </div>`
          : ""
      }
    `;

    const chatBox = document.getElementById("tutor-chat-box");
    chatBox.scrollTop = chatBox.scrollHeight;

    document.getElementById("preset-gemini").addEventListener("click", () => {
      state.tutorConfig.apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
      state.tutorConfig.model = "gemini-3.5-flash-lite";
      saveState();
      renderTutorTab();
    });

    document.getElementById("preset-openai").addEventListener("click", () => {
      state.tutorConfig.apiUrl = "https://api.openai.com/v1/chat/completions";
      state.tutorConfig.model = "gpt-4o-mini";
      saveState();
      renderTutorTab();
    });

    document.getElementById("tutor-api-url").addEventListener("input", (e) => {
      state.tutorConfig.apiUrl = e.target.value;
      saveState();
    });

    document.getElementById("tutor-api-key").addEventListener("input", (e) => {
      state.tutorConfig.apiKey = e.target.value;
      saveState();
    });

    document.getElementById("tutor-model").addEventListener("input", (e) => {
      const newModel = e.target.value.trim();
      state.tutorConfig.model = e.target.value;
      if (newModel && (state.tutorConfig.apiUrl || "").includes("generativelanguage.googleapis.com")) {
        state.tutorConfig.apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${newModel}:generateContent`;
        const urlInput = document.getElementById("tutor-api-url");
        if (urlInput) urlInput.value = state.tutorConfig.apiUrl;
      }
      saveState();
    });

    document.getElementById("tutor-mode").addEventListener("change", (e) => {
      state.tutorConfig.mode = e.target.value;
      saveState();
    });

    document.getElementById("tutor-context-ch").addEventListener("change", (e) => {
      state.tutorConfig.contextChapterKey = e.target.value;
      saveState();
    });

    document.getElementById("toggle-key-vis").addEventListener("click", () => {
      currentView.showApiKey = !currentView.showApiKey;
      renderTutorTab();
    });

    const inputEl = document.getElementById("tutor-input");
    const sendAction = () => {
      const val = inputEl.value.trim();
      if (!val || currentView.tutorLoading) return;
      inputEl.value = "";
      sendTutorMessage(val);
    };

    document.getElementById("tutor-send-btn").addEventListener("click", sendAction);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendAction();
      }
    });

    const clearBtn = document.getElementById("tutor-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.tutorMessages = [];
        currentView.tutorError = "";
        saveState();
        renderTutorTab();
      });
    }

    rootEl.querySelectorAll("[data-save-doubt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-save-doubt"));
        const msg = msgs[idx];
        if (!msg) return;
        const chObj = cfg.contextChapterKey
          ? chapters.find((c) => c.key === cfg.contextChapterKey)
          : null;
        const today = new Date().toLocaleDateString("pt-BR");
        const qText = msg.questionRef || "Dúvida salva do Tutor";
        if (!state.localDoubts) state.localDoubts = [];
        state.localDoubts.unshift({
          id: "local-" + Date.now(),
          title: qText,
          date: today,
          module: chObj ? `Módulo ${chObj.moduleNumber} · ${chObj.number}` : "Tutor IA",
          question: qText,
          html: `<h2>Pergunta</h2><p>${escapeHtml(qText)}</p><h2>Explicação do Tutor</h2><div>${formatSimpleMarkdown(msg.content)}</div>`
        });
        saveState();
        btn.textContent = "✓ Salva no Caderno!";
        btn.disabled = true;
      });
    });
  }

  function renderDoubtsTab() {
    backBtnEl.classList.add("hidden");
    progressTrackEl.classList.add("hidden");
    topbarTitleEl.textContent = "Caderno de Dúvidas";

    const deletedMap = state.deletedDoubts || {};
    const allDoubts = [...(state.localDoubts || []), ...DATA.doubts];
    const visibleDoubts = allDoubts.filter((d) => !deletedMap[d.id]);
    const hiddenCount = allDoubts.length - visibleDoubts.length;

    const items = visibleDoubts
      .map(
        (d) => `
        <details class="reader-card" style="margin-bottom:0.9rem;padding:1rem 1.1rem;">
          <summary style="list-style:none;cursor:pointer;display:flex;flex-direction:column;gap:0.45rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
              <span class="badge badge-accent">${d.module || "Geral"}</span>
              ${d.date ? `<span class="badge badge-muted">${d.date}</span>` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <strong style="font-size:1rem;line-height:1.4;color:var(--text);">${d.question || d.title || d.id}</strong>
              <span style="color:var(--accent);font-size:0.85rem;flex-shrink:0;">▾</span>
            </div>
          </summary>
          <div style="margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border);">
            <div class="prose">${d.html}</div>
            <div style="display:flex;justify-content:flex-end;margin-top:1rem;">
              <button type="button" class="secondary-btn" data-delete-doubt="${d.id}" style="padding:0.38rem 0.8rem;font-size:0.82rem;color:var(--danger);border-color:var(--danger-bg);">
                Excluir dúvida
              </button>
            </div>
          </div>
        </details>
      `
      )
      .join("");

    rootEl.innerHTML = `
      <section class="hero-banner">
        <span class="hero-kicker">Memória Personalizada de Estudos</span>
        <h1>Seu Caderno de Dúvidas Resolvidas</h1>
        <p>Toda dúvida importante que você tirar com seu <strong>Tutor Explicador</strong> no chat é transformada em uma ficha didática na pasta <code>duvidas/</code> e sincronizada aqui para consulta no celular.</p>
        ${
          hiddenCount > 0
            ? `<div style="margin-top:0.8rem;">
                 <button type="button" class="secondary-btn" id="restore-doubts-btn" style="padding:0.4rem 0.8rem;font-size:0.82rem;">
                   Restaurar ${hiddenCount} dúvida(s) excluída(s)
                 </button>
               </div>`
            : ""
        }
      </section>
      ${items || `<p style="color:var(--text-muted);text-align:center;padding:2rem 0;">Nenhuma dúvida visível no caderno.</p>`}
    `;

    rootEl.querySelectorAll("[data-delete-doubt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-doubt");
        if (!state.deletedDoubts) state.deletedDoubts = {};
        state.deletedDoubts[id] = true;
        saveState();
        renderDoubtsTab();
      });
    });

    const restoreBtn = document.getElementById("restore-doubts-btn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        state.deletedDoubts = {};
        saveState();
        renderDoubtsTab();
      });
    }
  }

  function updateReadingScrollBar() {
    if (!currentView.chapterKey) return;
    const docEl = document.documentElement;
    const scrollTop = docEl.scrollTop || document.body.scrollTop;
    const scrollHeight = docEl.scrollHeight - docEl.clientHeight;
    const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 100;
    progressBarEl.style.width = pct + "%";
  }

  function render() {
    applyPreferences();
    renderSidebarProgress();
    updateNavHighlights();

    if (currentView.tab === "trilha") {
      if (currentView.chapterKey) renderChapterReader(currentView.chapterKey);
      else renderTrilhaList();
    } else if (currentView.tab === "provas") {
      renderExamsTab();
    } else if (currentView.tab === "glossario") {
      renderGlossaryTab();
    } else if (currentView.tab === "tutor") {
      renderTutorTab();
    } else if (currentView.tab === "duvidas") {
      renderDoubtsTab();
    }
  }

  // Event bindings
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.getAttribute("data-tab")));
  });

  backBtnEl.addEventListener("click", () => {
    currentView.chapterKey = null;
    render();
  });

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.getAttribute("data-set-theme");
      saveState();
      applyPreferences();
      renderMermaidIfPresent();
    });
  });

  document.querySelectorAll("[data-set-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.font = btn.getAttribute("data-set-font");
      saveState();
      applyPreferences();
    });
  });

  document.getElementById("cycle-theme-btn").addEventListener("click", () => {
    const order = ["dark", "light", "sepia"];
    state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
    saveState();
    applyPreferences();
    renderMermaidIfPresent();
  });

  document.getElementById("cycle-font-btn").addEventListener("click", () => {
    const order = ["sm", "md", "lg"];
    state.font = order[(order.indexOf(state.font) + 1) % order.length];
    saveState();
    applyPreferences();
  });

  window.addEventListener("scroll", updateReadingScrollBar, { passive: true });

  if ("serviceWorker" in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js", { updateViaCache: "none" })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    });
  }

  render();
})();
