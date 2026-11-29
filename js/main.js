// Interatividade e controle da página do Batismo

const SYMBOLS_DATA = {
      agua: {
        title: `A Água Batismal`,
        tag: `Sinal central · Rito Essencial`,
        moment: `Consagrada pela oração de epiclese na fonte batismal, precede a tríplice imersão ou infusão sobre a cabeça da criança.`,
        word: `«N., eu te batizo em nome do Pai, e do Filho, e do Espírito Santo.» (Mt 28,19; CIC 1240)`,
        root: `No princípio, o Espírito pairava sobre as águas da criação; no Dilúvio e na travessia do Mar Vermelho, a água destruiu a escravidão e abriu passagem à liberdade. Em Jo 3,1–13, Jesus revela a Nicodemos a necessidade de renascer da água e do Espírito.`,
        meaning: `A água material por si só não apaga culpas; é o Espírito Santo quem nela age para sepultar o pecado original, cancelar o mal e fazer emergir uma nova criatura (2Cor 5,17).`,
        svg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.5C12 2.5 5.5 10.2 5.5 14.5C5.5 18.1 8.4 21 12 21C15.6 21 18.5 18.1 18.5 14.5C18.5 10.2 12 2.5 12 2.5Z"/><path d="M9 15.2C9.3 17 10.7 18.2 12.5 18.4" stroke-linecap="round"/></svg>`
      },
      cruz: {
        title: `O Sinal da Cruz`,
        tag: `Primeiro selo · Acolhimento`,
        moment: `Traçado em silêncio na fronte da criança pelo celebrante e, logo após, por seus pais e padrinhos à porta da igreja.`,
        word: `«Em nome da comunidade cristã, eu vos assinalo com o sinal da cruz de Cristo Salvador.»`,
        root: `Pela morte redentora na Cruz, Cristo reconciliou a humanidade com o Pai Eterno e nos introduziu na amizade da Santíssima Trindade.`,
        meaning: `Ao traçarem a cruz na testa do filho, os pais exercem seu ministério de bênção dentro da Igreja doméstica, inaugurando o hábito belo de abençoar os filhos tanto na infância quanto na vida adulta.`,
        svg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg"><path d="M12 3V21M6 8.5H18" stroke-linecap="round"/><circle cx="12" cy="8.5" r="2.5"/></svg>`
      },
      oleo: {
        title: `As Duas Unções com Óleo`,
        tag: `Fortaleza e Consagração`,
        moment: `Primeira unção no peito com o Óleo dos Catecúmenos antes da água; segunda unção no alto da cabeça com o Santo Crisma depois do Batismo.`,
        word: `«Unge-vos com o crisma da salvação, para que permaneçais membros de Cristo sacerdote, profeta e rei.» (CIC 1241)`,
        root: `No Antigo Testamento eram ungidos sacerdotes, profetas e reis. O próprio Jesus é o Cristo, isto é, o Ungido pelo Espírito Santo.`,
        meaning: `O Óleo dos Catecúmenos fortalece o batizando na renúncia ao mal; o Santo Crisma, óleo perfumado consagrado pelo bispo, incorpora o novo cristão a Cristo como povo sacerdotal, profético e régio (1Pd 2,9–10), anunciando o futuro sacramento da Confirmação (CIC 1242).`,
        svg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg"><path d="M9 4H15L14 7.5C16.5 9.2 17.5 12 17 15.2C16.5 18.2 14.5 20.5 12 20.5C9.5 20.5 7.5 18.2 7 15.2C6.5 12 7.5 9.2 10 7.5L9 4Z" stroke-linejoin="round"/><path d="M10 13.5H14" stroke-linecap="round"/></svg>`
      },
      veste: {
        title: `A Veste Branca`,
        tag: `Rito Explicativo · Dignidade`,
        moment: `Entregue e colocada sobre a criança logo após a unção com o Santo Crisma.`,
        word: `«Agora sois nova criatura e estais revestidos de Cristo. Conservai-a imaculada até à vida eterna.»`,
        root: `Remonta aos primeiros séculos, quando os adultos deixavam as vestes antigas antes de descer à piscina batismal e, ao emergir das águas, recebiam túnicas brancas.`,
        meaning: `Simboliza que o batizado se revestiu de Cristo (Gl 3,27) e recebeu a veste nupcial da amizade com Deus, apontando desde já para a mesa da Eucaristia e o banquete das núpcias do Cordeiro (CIC 1244).`,
        svg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 4L5 7L7 10.5L8.5 9.5V20H15.5V9.5L17 10.5L19 7L15.5 4C14.6 5.2 13.4 5.8 12 5.8C10.6 5.8 9.4 5.2 8.5 4Z" stroke-linejoin="round"/></svg>`
      },
      vela: {
        title: `A Vela Acesa no Círio Pascal`,
        tag: `Rito Explicativo · Luz de Cristo`,
        moment: `Os padrinhos ou o pai acendem a vela da criança na chama do Círio Pascal após a entrega da veste branca.`,
        word: `«Recebei a luz de Cristo. A vós, pais e padrinhos, se confia o encargo de velar por esta luz.» (Mt 5,14; CIC 1243)`,
        root: `Na liturgia bizantina o Batismo é chamado de «iluminação». A chama vem diretamente do Círio Pascal, sinal de Cristo ressuscitado que dissipou as trevas.`,
        meaning: `Recorda que a criança não caminha mais na escuridão do pecado, mas se torna filha da luz. Pais e padrinhos assumem o dever de manter essa fé acesa até o encontro definitivo com o Senhor.`,
        svg: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg"><path d="M12 3C12 3 14.2 5.4 14.2 7.1C14.2 8.3 13.2 9.3 12 9.3C10.8 9.3 9.8 8.3 9.8 7.1C9.8 5.4 12 3 12 3Z"/><rect x="9.2" y="11" width="5.6" height="9.5" rx="0.5"/><path d="M12 9.3V11" stroke-linecap="round"/></svg>`
      }
    };

    const REFLECTION_PROMPTS = [
      `Quais três frutos espirituais do Batismo mais tocam nossa família neste momento?`,
      `De que maneiras concretas nossos gestos diários dentro de casa podem ser o primeiro evangelho para esta criança?`,
      `Como pais e padrinhos podem permanecer próximos ao longo do crescimento humano e cristão do afilhado?`,
      `Que prece ou bênção queremos deixar escrita hoje para lembrar a esta criança quando ela crescer?`
    ];

    let appState = {
      childName: ``,
      roleHighlight: `all`,
      ritualMode: `all`,
      currentStep: 1,
      completedStages: [],
      selectedSymbol: `agua`,
      activePromptIndex: 0,
      notesByPrompt: [``, ``, ``, ``],
      prepChecklist: {
        registo: false,
        curso: false,
        paroquia: false,
        veste: false,
        vela: false,
        flor: false
      }
    };

    let saveTimer = null;
    let isHydrating = false;

    async function persistState() {
      if (isHydrating) return;
      if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
        try {
          await window.notebookAppApi.setAppState(appState);
        } catch (err) {
          /* Ignore transient host save error */
        }
      }
    }

    function applyChildName(rawVal) {
      appState.childName = rawVal.trim();
      const display = appState.childName.length > 0 ? appState.childName : `N.`;
      const slots = document.querySelectorAll(`[data-name-slot="true"]`);
      slots.forEach(function(slot) {
        slot.textContent = display;
      });
    }

    function updateChildName(rawVal) {
      applyChildName(rawVal);
      persistState();
    }

    function setRoleHighlight(role) {
      appState.roleHighlight = role;
      const flow = document.getElementById(`ritual-flow`);
      if (flow) {
        flow.setAttribute(`data-role-filter`, role);
      }
      const buttons = document.querySelectorAll(`.role-btn`);
      buttons.forEach(function(btn) {
        btn.setAttribute(`aria-pressed`, btn.dataset.filter === role ? `true` : `false`);
      });
      persistState();
    }

    function setRitualMode(mode) {
      appState.ritualMode = mode;
      const allBtn = document.getElementById(`mode-all-btn`);
      const focusBtn = document.getElementById(`mode-focus-btn`);
      const pager = document.getElementById(`step-pager`);

      if (allBtn) allBtn.setAttribute(`aria-pressed`, mode === `all` ? `true` : `false`);
      if (focusBtn) focusBtn.setAttribute(`aria-pressed`, mode === `focus` ? `true` : `false`);

      if (pager) {
        if (mode === `focus`) {
          pager.classList.add(`is-visible`);
        } else {
          pager.classList.remove(`is-visible`);
        }
      }

      renderRitualStagesVisibility();
      persistState();
    }

    function renderRitualStagesVisibility() {
      const stages = document.querySelectorAll(`.ritual-stage`);
      stages.forEach(function(stageEl) {
        const num = Number(stageEl.dataset.stage);
        if (appState.ritualMode === `focus` && num !== appState.currentStep) {
          stageEl.classList.add(`is-hidden-in-focus`);
        } else {
          stageEl.classList.remove(`is-hidden-in-focus`);
        }
      });

      const navButtons = document.querySelectorAll(`.step-nav-btn`);
      navButtons.forEach(function(btn) {
        const num = Number(btn.dataset.jump);
        btn.classList.toggle(`is-current`, num === appState.currentStep);
      });

      const indicator = document.getElementById(`pager-indicator`);
      if (indicator) {
        indicator.textContent = `Etapa ` + appState.currentStep + ` de 6`;
      }

      const prevBtn = document.getElementById(`prev-step-btn`);
      const nextBtn = document.getElementById(`next-step-btn`);
      if (prevBtn) prevBtn.disabled = appState.currentStep <= 1;
      if (nextBtn) nextBtn.disabled = appState.currentStep >= 6;
    }

    function jumpToStage(stageNum) {
      appState.currentStep = stageNum;
      renderRitualStagesVisibility();
      const target = document.getElementById(`etapa-` + stageNum);
      if (target) {
        target.scrollIntoView({ behavior: `smooth`, block: `start` });
      }
      persistState();
    }

    function navigateStep(delta) {
      const next = Math.max(1, Math.min(6, appState.currentStep + delta));
      jumpToStage(next);
    }

    function toggleStageDone(stageNum) {
      const idx = appState.completedStages.indexOf(stageNum);
      if (idx === -1) {
        appState.completedStages.push(stageNum);
      } else {
        appState.completedStages.splice(idx, 1);
      }
      renderStageDoneStates();
      persistState();
    }

    function renderStageDoneStates() {
      for (let i = 1; i <= 6; i++) {
        const isDone = appState.completedStages.indexOf(i) !== -1;
        const article = document.getElementById(`etapa-` + i);
        const btn = document.querySelector(`[data-stage-btn="` + i + `"]`);
        const navBtn = document.querySelector(`.step-nav-btn[data-jump="` + i + `"]`);

        if (article) article.classList.toggle(`is-completed`, isDone);
        if (btn) {
          btn.setAttribute(`aria-pressed`, isDone ? `true` : `false`);
          btn.textContent = isDone ? `Etapa concluída` : `Marcar como concluída`;
        }
        if (navBtn) {
          navBtn.classList.toggle(`is-done`, isDone);
          const check = navBtn.querySelector(`.step-nav-check`);
          if (check) check.textContent = isDone ? `✓` : ``;
        }
      }

      const label = document.getElementById(`ritual-progress-label`);
      if (label) {
        const count = appState.completedStages.length;
        label.textContent = count + ` de 6 etapas concluídas`;
      }
    }

    function selectSymbol(key) {
      if (!SYMBOLS_DATA[key]) return;
      appState.selectedSymbol = key;

      const tabs = document.querySelectorAll(`.symbol-tab-btn`);
      tabs.forEach(function(tab) {
        tab.setAttribute(`aria-selected`, tab.dataset.symbol === key ? `true` : `false`);
      });

      const data = SYMBOLS_DATA[key];
      const panel = document.getElementById(`symbol-detail-panel`);
      if (panel) {
        panel.innerHTML = `
          <div class="symbol-detail-header">
            <div class="symbol-emblem-large" aria-hidden="true">${data.svg}</div>
            <div>
              <h3>${data.title}</h3>
              <span class="symbol-tag">${data.tag}</span>
            </div>
          </div>
          <p style="margin: 0 0 var(--space-md) 0; font-size: 1.03125rem; color: var(--on-surface);">
            ${data.meaning}
          </p>
          <blockquote class="liturgical-quote" style="margin: var(--space-md) 0;">
            <p>${data.word}</p>
            <footer>Fórmula ou referência do rito</footer>
          </blockquote>
          <div class="symbol-facts-grid">
            <div class="symbol-fact-item">
              <h4>Momento na Celebração</h4>
              <p>${data.moment}</p>
            </div>
            <div class="symbol-fact-item">
              <h4>Raiz Bíblica e Patrística</h4>
              <p>${data.root}</p>
            </div>
          </div>
        `;
      }
      persistState();
    }

    function selectReflectionPrompt(idx) {
      if (idx < 0 || idx >= REFLECTION_PROMPTS.length) return;
      appState.activePromptIndex = idx;

      const buttons = document.querySelectorAll(`.prompt-btn`);
      buttons.forEach(function(btn) {
        btn.setAttribute(`aria-pressed`, Number(btn.dataset.prompt) === idx ? `true` : `false`);
      });

      const qEl = document.getElementById(`active-prompt-question`);
      if (qEl) {
        qEl.textContent = REFLECTION_PROMPTS[idx];
      }

      const ta = document.getElementById(`reflection-textarea`);
      if (ta) {
        const stored = appState.notesByPrompt[idx];
        ta.value = stored && stored.trim().length > 0 ? stored : ``;
      }

      const status = document.getElementById(`reflection-save-status`);
      if (status) status.textContent = ``;

      persistState();
    }

    function saveReflectionNote(text) {
      appState.notesByPrompt[appState.activePromptIndex] = text;
      const status = document.getElementById(`reflection-save-status`);
      if (status) {
        status.textContent = `Anotação guardada.`;
      }
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function() {
        persistState();
      }, 250);
    }

    function togglePrepItem(key, checked) {
      appState.prepChecklist[key] = Boolean(checked);
      renderPrepChecklist();
      persistState();
    }

    function renderPrepChecklist() {
      let count = 0;
      const keys = Object.keys(appState.prepChecklist);
      keys.forEach(function(k) {
        const cb = document.querySelector(`[data-check="` + k + `"]`);
        if (cb) {
          cb.checked = Boolean(appState.prepChecklist[k]);
        }
        if (appState.prepChecklist[k]) count++;
      });

      const counter = document.getElementById(`checklist-counter`);
      if (counter) {
        counter.textContent = count + ` / ` + keys.length + ` itens`;
      }
    }

    function evaluateGodparent() {
      const ageSel = document.getElementById(`elig-age`);
      const stateSel = document.getElementById(`elig-state`);
      const box = document.getElementById(`eligibility-result`);
      if (!ageSel || !stateSel || !box) return;

      const ageVal = ageSel.value;
      const stateVal = stateSel.value;

      box.classList.remove(`is-eligible`, `is-ineligible`);

      if (ageVal === `noncatholic`) {
        box.classList.add(`is-ineligible`);
        box.innerHTML = `<strong>Atenção canônica (Cân. 874):</strong> Para exercer o múnus de padrinho ou madrinha católico é necessário ser batizado e praticante na Igreja Católica. Um cristão batizado de outra igreja pode atuar apenas como <em>testemunha do Batismo</em> juntamente com um padrinho católico.`;
        return;
      }

      if (ageVal === `young`) {
        box.classList.add(`is-ineligible`);
        box.innerHTML = `<strong>Atenção diocesana:</strong> Pela norma da Igreja e regulamento pastoral, o padrinho deve ter completado 16 anos e já ter recebido a Sagrada Eucaristia (e ser crismado conforme a norma geral, observando-se as orientações da diocese local).`;
        return;
      }

      if (stateVal === `cohabiting`) {
        box.classList.add(`is-ineligible`);
        box.innerHTML = `<strong>Impedimento canônico (Cân. 874):</strong> Conforme o regulamento diocesano, solteiros que vivem maritalmente e divorciados em segunda união não podem assumir o encargo de padrinhos. Caso não tenham impedimento para o Matrimônio, a Igreja convida com carinho a discernirem o sacramento no tempo oportuno.`;
        return;
      }

      box.classList.add(`is-eligible`);
      if (stateVal === `divorced_alone`) {
        box.innerHTML = `<strong>Apto para ser padrinho ou madrinha:</strong> Divorciados que vivem sozinhos e em consonância com a fé católica podem exercer o encargo de padrinhos, conforme o regulamento diocesano.`;
      } else {
        box.innerHTML = `<strong>Apto para ser padrinho ou madrinha:</strong> Cumpre os requisitos canônicos e diocesanos. A paróquia pede que participe do encontro de preparação e cultive presença constante junto à criança e aos pais.`;
      }
    }

    function handleResetState(btn) {
      if (!btn) return;
      if (btn.dataset.armed !== `true`) {
        btn.dataset.armed = `true`;
        btn.textContent = `Clique novamente para limpar`;
        setTimeout(function() {
          if (btn.dataset.armed === `true`) {
            btn.dataset.armed = `false`;
            btn.textContent = `Limpar anotações`;
          }
        }, 4000);
        return;
      }

      btn.dataset.armed = `false`;
      btn.textContent = `Limpar anotações`;

      appState = {
        childName: ``,
        roleHighlight: `all`,
        ritualMode: `all`,
        currentStep: 1,
        completedStages: [],
        selectedSymbol: `agua`,
        activePromptIndex: 0,
        notesByPrompt: [``, ``, ``, ``],
        prepChecklist: {
          registo: false,
          curso: false,
          paroquia: false,
          veste: false,
          vela: false,
          flor: false
        }
      };

      const nameInput = document.getElementById(`child-name-input`);
      if (nameInput) nameInput.value = ``;
      updateChildName(``);
      setRoleHighlight(`all`);
      setRitualMode(`all`);
      renderStageDoneStates();
      selectSymbol(`agua`);
      selectReflectionPrompt(0);
      renderPrepChecklist();
      persistState();
    }

    function setupObservers() {
      const navLinks = document.querySelectorAll(`.chapter-link`);
      const sections = [`ritual`, `simbolos`, `guia-coracao`, `pastoral`];

      if (`IntersectionObserver` in window) {
        const navObserver = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach(function(link) {
                link.classList.toggle(`is-active`, link.dataset.section === id);
              });
            }
          });
        }, { rootMargin: `-20% 0px -65% 0px` });

        sections.forEach(function(id) {
          const el = document.getElementById(id);
          if (el) navObserver.observe(el);
        });
      }
    }

    async function initApp() {
      if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
        try {
          const saved = await window.notebookAppApi.getAppState();
          if (saved && typeof saved === `object`) {
            if (typeof saved.childName === `string`) appState.childName = saved.childName;
            if (typeof saved.roleHighlight === `string`) appState.roleHighlight = saved.roleHighlight;
            if (typeof saved.ritualMode === `string`) appState.ritualMode = saved.ritualMode;
            if (typeof saved.currentStep === `number`) appState.currentStep = saved.currentStep;
            if (Array.isArray(saved.completedStages)) appState.completedStages = saved.completedStages;
            if (typeof saved.selectedSymbol === `string`) appState.selectedSymbol = saved.selectedSymbol;
            if (typeof saved.activePromptIndex === `number`) appState.activePromptIndex = saved.activePromptIndex;
            if (Array.isArray(saved.notesByPrompt)) appState.notesByPrompt = saved.notesByPrompt;
            if (saved.prepChecklist && typeof saved.prepChecklist === `object`) {
              appState.prepChecklist = Object.assign({}, appState.prepChecklist, saved.prepChecklist);
            }
          }
        } catch (err) {
          /* Start with clean default state */
        }
      }

      const nameInput = document.getElementById(`child-name-input`);
      if (nameInput) nameInput.value = appState.childName;

      isHydrating = true;
      applyChildName(appState.childName);
      setRoleHighlight(appState.roleHighlight);
      setRitualMode(appState.ritualMode);
      renderStageDoneStates();
      selectSymbol(appState.selectedSymbol);
      selectReflectionPrompt(appState.activePromptIndex);
      renderPrepChecklist();
      evaluateGodparent();
      setupObservers();
      isHydrating = false;

      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
        window.notebookAppApi.notifyAppReady();
      }
    }

    document.addEventListener(`DOMContentLoaded`, initApp);