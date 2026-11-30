    /*
     * Shared interactions for index.html, formacao/index.html, and the celebration reference.
     * Each feature checks for its own page elements so both pages can use this file.
     */

    // Content for the two Lectio Divina panels, indexed by encounter and step.
    const LECTIO_DATA = {
      1: [
        `<p><strong>O que o texto diz em si?</strong> Quais palavras, verbos ou gestos de Jesus mais chamam a minha atenção nesta passagem?</p>`,
        `<p><strong>O que essa passagem diz para mim hoje?</strong> Como o pedido de “fazer discípulos” e “ensinar a observar” toca a minha realidade como pai, mãe, padrinho ou madrinha?</p>`,
        `<p><strong>O que essa Palavra me leva a dizer a Deus?</strong> Diante da missão de acompanhar uma criança na fé, o que eu quero pedir, agradecer ou confiar ao Senhor hoje?</p>`,
        `<p><strong>Como esta Palavra me convida a contemplar?</strong> Ao ouvir a promessa de Jesus — “estarei convosco todos os dias” —, o que se transforma em minha maneira de olhar a caminhada de fé da criança?</p>`,
        `<p><strong>Que compromisso concreto assumo?</strong> Que atitude simples posso viver nesta semana para ajudar a criança a crescer na amizade com Jesus?</p>`
      ],
      2: [
        `<p><strong>O que o texto diz em si?</strong> O que São Paulo pede ao Pai em favor das famílias e quais expressões mais tocam o meu coração?</p>`,
        `<p><strong>O que essa passagem diz para mim hoje?</strong> O que significa, na prática, criar uma criança “enraizada e alicerçada no amor” dentro da nossa casa e na convivência com os padrinhos?</p>`,
        `<p><strong>O que essa Palavra me leva a dizer a Deus?</strong> Que força interior eu peço ao Espírito Santo hoje para nossa família e para a caminhada desta criança?</p>`,
        `<p><strong>Como esta Palavra me convida a contemplar?</strong> Ao lembrar que Cristo deseja habitar pela fé em nossos corações, como percebo sua presença na vida da minha família?</p>`,
        `<p><strong>Que compromisso concreto assumo?</strong> Que gesto simples de carinho, oração ou presença posso cultivar com meu filho ou afilhado?</p>`
      ]
    };

    // Illustration and explanatory text shown by the symbols explorer.
    const SYMBOLS_DATA = {
      agua: {
        kicker: `01 · Renascimento e Libertação`,
        title: `Água Batismal`,
        svg: `<svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 6c0 0-9 10.5-9 17.5a9 9 0 0 0 18 0C29 16.5 20 6 20 6z" /><path d="M15 24c1.2 2.2 3.3 3.2 5.5 3.2" stroke-opacity="0.6" /></svg>`,
        p1: `Desde o início da criação, o Espírito de Deus pairava sobre as águas das quais brota a vida. No Antigo Testamento, o Dilúvio e a travessia do Mar Vermelho revelam a água que destrói a escravidão do mal e abre caminho para a liberdade.`,
        p2: `Pela oração de epiclese, a Igreja pede que o poder do Espírito Santo desça sobre a água batismal, para que o batizado nasça da água e do Espírito (Jo 3,5). A tríplice imersão ou infusão realiza a morte para o pecado e a entrada na vida da Santíssima Trindade.`,
        quote: `“A água batismal é consagrada por uma oração de epiclese; os que nela são batizados nascem da água e do Espírito.” (CIC, n. 1238)`
      },
      cruz: {
        kicker: `02 · Pertença a Cristo e Bênção Familiar`,
        title: `Sinal da Cruz`,
        svg: `<svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 7v26M11 16h18" /><circle cx="20" cy="20" r="15" stroke-opacity="0.3" /></svg>`,
        p1: `Logo à porta da igreja, depois do diálogo inicial, o celebrante traça o Sinal da Cruz na fronte da criança e convida os pais e os padrinhos a repetirem o mesmo gesto.`,
        p2: `Esse gesto exprime o primeiro encontro da criança com Cristo Salvador, que pela Cruz reconciliou a humanidade com o Pai. Ao traçar a cruz no filho, os pais exercem seu sacerdócio batismal e sua graça matrimonial, assumindo o costume cristão de abençoar seus filhos enquanto pequenos e depois de crescidos.`,
        quote: `“Eu vos assinalo com o sinal da cruz, e depois de mim os vossos pais e padrinhos vão assinalar-vos com o mesmo sinal de Cristo Salvador.” (Ritual Romano)`
      },
      oleo: {
        kicker: `03 · Fortalecimento e Consagração`,
        title: `Óleos Santos (Catecúmenos e Crisma)`,
        svg: `<svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16 9h8l-1.5 4h-5L16 9z" /><path d="M17.5 13C14 15.5 12 19.5 12 24a8 8 0 0 0 16 0c0-4.5-2-8.5-5.5-11" /><path d="M20 19v8M17 23h6" stroke-opacity="0.6" /></svg>`,
        p1: `O rito traz duas unções distintas. Antes da água, o Óleo dos Catecúmenos é aplicado no peito, suplicando a força de Cristo para que a criança renuncie ao mal e cresça na fé.`,
        p2: `Após o Batismo, o alto da cabeça é ungido com o Santo Crisma, óleo perfumado consagrado pelo Bispo. Assim como reis, sacerdotes e profetas eram ungidos no Antigo Testamento, o novo cristão é incorporado a Cristo, Sacerdote, Profeta e Rei (1Pd 2,9-10), anunciando uma segunda unção plena na Crisma.`,
        quote: `“Ele tornou-se cristão, quer dizer, ungido pelo Espírito Santo, incorporado em Cristo, sacerdote, profeta e rei.” (CIC, n. 1241)`
      },
      veste: {
        kicker: `04 · Dignidade da Nova Criatura`,
        title: `Veste Branca`,
        svg: `<svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 9l6 3 6-3 5 5-4 4-2-2v15H15V16l-2 2-4-4 5-5z" /></svg>`,
        p1: `Na Igreja antiga, os adultos despiam suas antigas vestes ao descer à piscina batismal e, ao sair purificados, recebiam uma túnica branca, sinal visível de que haviam deixado o homem velho para revestir-se de Cristo.`,
        p2: `A veste branca expressa a nova dignidade filial que a criança recebe e a esperança de chegar ao banquete eterno com a veste da amizade com Deus. Por isso o rito orienta pais e padrinhos a ajudarem a criança, com palavras e exemplos, a conservar essa dignidade até a vida eterna.`,
        quote: `“A veste branca simboliza que o batizado se revestiu de Cristo e ressuscitou com Ele.” (CIC, n. 1244)`
      },
      vela: {
        kicker: `05 · Filhos da Luz`,
        title: `Vela Acesa no Círio Pascal`,
        svg: `<svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 6c-2.5 3.5-3 6 0 8.5 3-2.5 2.5-5 0-8.5z" /><rect x="16" y="17" width="8" height="16" rx="1" /><path d="M13 33h14" /></svg>`,
        p1: `Ao receber a vela acesa diretamente no Círio Pascal, símbolo do Cristo Ressuscitado que venceu as trevas, pais e padrinhos recebem o encargo de manter acesa a chama da fé na vida da criança.`,
        p2: `Iluminados por Cristo, os batizados tornam-se luz do mundo (Mt 5,14) e podem caminhar em direção ao altar para rezar juntos o Pai-Nosso, oração própria dos filhos de Deus.`,
        quote: `“A vela, acesa no círio pascal, significa que Cristo iluminou o neófito. Em Cristo, os batizados são a luz do mundo.” (CIC, n. 1243)`
      }
    };

    const RITE_FORMATS = {
      multiple: {
        label: `Fora da Missa · várias crianças`,
        mass: false
      },
      single: {
        label: `Fora da Missa · uma criança`,
        mass: false
      },
      'mass-multiple': {
        label: `Na Missa · várias crianças`,
        mass: true
      },
      'mass-single': {
        label: `Na Missa · uma criança`,
        mass: true
      }
    };

    const PARISH_DATA = {
      baptismSchedule: `Catedral de São Raimundo Nonato: no último sábado de cada mês, às 9h.`,
      massSchedule: `Segunda a sexta: às 18h15.`,
      officeHours: `Segunda a sexta: das 8h às 12h e das 14h às 17h.`,
      whatsappNumber: `5589981220313`,
      phoneLabel: `(89) 98122-0313`
    };

    function applyParishInformation() {
      const baptismSchedule = document.getElementById(`display-baptism-schedule`);
      const massSchedule = document.getElementById(`display-mass-schedule`);
      const officeHours = document.getElementById(`display-office-hours`);
      const contact = document.getElementById(`display-contact`);

      if (baptismSchedule) baptismSchedule.textContent = PARISH_DATA.baptismSchedule;
      if (massSchedule) massSchedule.textContent = PARISH_DATA.massSchedule;
      if (officeHours) officeHours.textContent = PARISH_DATA.officeHours;
      if (contact) {
        contact.textContent = `Secretaria Paroquial: `;
        const link = document.createElement(`a`);
        link.href = `https://wa.me/` + PARISH_DATA.whatsappNumber;
        link.target = `_blank`;
        link.rel = `noopener`;
        link.textContent = PARISH_DATA.phoneLabel;
        contact.appendChild(link);
        contact.appendChild(document.createTextNode(`.`));
      }
    }

    // Store current interface choices; values reset on reload until persistence is implemented.
    let appState = {
      riteIndex: 0,
      riteView: `full`,
      riteFormat: `multiple`,
      activeSymbol: `agua`,
      checklist: { c1: false, c2: false, c3: false, c4: false, c5: false, c6: false }
    };

    async function persistState() {
      // Persistence is intentionally disabled while the guide remains session-only.
      return;
    }

    // Keep the selected rite moment, step buttons, and focused article in sync.
    function focusRiteMoment(idx, skipScroll) {
      const clamped = Math.max(0, Math.min(5, idx));
      appState.riteIndex = clamped;

      const pills = document.querySelectorAll(`.step-pill`);
      pills.forEach(function (pill, i) {
        pill.classList.toggle(`is-current`, i === clamped);
      });

      const activeScript = document.querySelector(`[data-rite-script="${appState.riteFormat}"]`);
      const moments = activeScript ? activeScript.querySelectorAll(`.rite-moment`) : [];
      moments.forEach(function (m, i) {
        m.classList.toggle(`is-focused`, i === clamped);
      });

      const indicator = document.getElementById(`rite-step-indicator`);
      if (indicator) indicator.textContent = `Momento ` + (clamped + 1) + ` de 6`;

      if (!skipScroll && moments[clamped]) {
        moments[clamped].scrollIntoView({ behavior: `smooth`, block: `start` });
      }
      persistState();
    }

    // Switch between the complete ritual text and the response-focused reading view.
    function setRiteView(mode) {
      appState.riteView = mode === `responses` ? `responses` : `full`;
      document.querySelectorAll(`.rite-script`).forEach(function (script) {
        script.setAttribute(`data-view`, appState.riteView);
      });
      const btnFull = document.getElementById(`btn-view-full`);
      const btnResp = document.getElementById(`btn-view-responses`);
      if (btnFull) btnFull.setAttribute(`aria-pressed`, appState.riteView === `full` ? `true` : `false`);
      if (btnResp) btnResp.setAttribute(`aria-pressed`, appState.riteView === `responses` ? `true` : `false`);
      persistState();
    }

    // Select one complete rite variant and reveal only its matching guidance.
    function setRiteFormat(mode) {
      appState.riteFormat = Object.prototype.hasOwnProperty.call(RITE_FORMATS, mode)
        ? mode
        : `multiple`;
      const selectedFormat = RITE_FORMATS[appState.riteFormat];

      document.querySelectorAll(`[data-rite-format]`).forEach(function (button) {
        const isCurrent = button.dataset.riteFormat === appState.riteFormat;
        button.classList.toggle(`is-current`, isCurrent);
        button.setAttribute(`aria-pressed`, isCurrent ? `true` : `false`);
      });
      document.querySelectorAll(`[data-format-panel]`).forEach(function (panel) {
        panel.hidden = panel.dataset.formatPanel !== appState.riteFormat;
      });
      // Each format is a complete, independently editable script in the celebration reference.
      document.querySelectorAll(`[data-rite-script]`).forEach(function (script) {
        script.hidden = script.dataset.riteScript !== appState.riteFormat;
      });
      updateRiteFormatStatus();
      document.querySelectorAll(`[data-rite-only]`).forEach(function (item) {
        item.hidden = (item.dataset.riteOnly === `mass`) !== selectedFormat.mass;
      });
      focusRiteMoment(appState.riteIndex, true);
    }

    // Announce the active format so the user can see which rite is currently displayed.
    function updateRiteFormatStatus() {
      const status = document.getElementById(`rite-format-status`);
      const selectedFormat = RITE_FORMATS[appState.riteFormat];
      if (status) status.textContent = `Roteiro selecionado: ` + selectedFormat.label + `.`;
    }

    // Render a selected Lectio Divina reflection and update its tab state.
    function selectLectio(encounterNum, stepIdx, clickedBtn) {
      const panel = document.getElementById(`lectio-panel-` + encounterNum);
      const list = LECTIO_DATA[encounterNum];
      if (!panel || !list || !list[stepIdx]) return;
      panel.innerHTML = list[stepIdx];
      panel.setAttribute(`role`, `tabpanel`);
      panel.setAttribute(`aria-labelledby`, `lectio-tab-` + encounterNum + `-` + stepIdx);
      panel.tabIndex = 0;

      if (clickedBtn && clickedBtn.parentElement) {
        const tabs = clickedBtn.parentElement.querySelectorAll(`.lectio-tab`);
        tabs.forEach(function (t) {
          t.setAttribute(`aria-selected`, t === clickedBtn ? `true` : `false`);
          t.setAttribute(`tabindex`, t === clickedBtn ? `0` : `-1`);
        });
      }
    }

    // Expand or collapse one lesson panel and keep its button's ARIA state accurate.
    function toggleLesson(btn) {
      if (!btn) return;
      const panelId = btn.getAttribute(`aria-controls`);
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const isExpanded = btn.getAttribute(`aria-expanded`) === `true`;
      btn.setAttribute(`aria-expanded`, isExpanded ? `false` : `true`);
      panel.hidden = isExpanded;
    }

    // Expand all lesson panels when any are closed; otherwise collapse them all.
    function toggleAllLessons(containerId, btn) {
      const container = document.getElementById(containerId);
      if (!container || !btn) return;
      const triggers = container.querySelectorAll(`.lesson-trigger`);
      let anyClosed = false;
      triggers.forEach(function (t) {
        if (t.getAttribute(`aria-expanded`) !== `true`) anyClosed = true;
      });
      triggers.forEach(function (t) {
        const panelId = t.getAttribute(`aria-controls`);
        const panel = panelId ? document.getElementById(panelId) : null;
        t.setAttribute(`aria-expanded`, anyClosed ? `true` : `false`);
        if (panel) panel.hidden = !anyClosed;
      });
      btn.textContent = anyClosed ? `Recolher todas` : `Expandir todas`;
    }

    // Render the selected symbol card and synchronize the symbol selector buttons.
    function selectSymbol(key, clickedBtn) {
      const data = SYMBOLS_DATA[key];
      const card = document.getElementById(`symbol-detail-card`);
      if (!data || !card) return;
      appState.activeSymbol = key;

      const reduceMotion = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      card.style.opacity = `0`;
      card.style.transform = reduceMotion ? `none` : `translateY(6px)`;
      card.innerHTML =
        `<div class="symbol-detail-top">` +
          `<div class="symbol-art-stage">` + data.svg + `</div>` +
          `<div>` +
            `<span class="section-eyebrow">` + data.kicker + `</span>` +
            `<h3>` + data.title + `</h3>` +
          `</div>` +
        `</div>` +
        `<div class="symbol-detail-body">` +
          `<p>` + data.p1 + `</p>` +
          `<p>` + data.p2 + `</p>` +
          `<blockquote class="symbol-quote">` + data.quote + `</blockquote>` +
        `</div>`;

      const buttons = document.querySelectorAll(`.symbol-btn`);
      buttons.forEach(function (b) {
        b.setAttribute(`aria-selected`, b.dataset.symbol === key ? `true` : `false`);
      });
      requestAnimationFrame(function () {
        card.style.opacity = `1`;
        card.style.transform = `none`;
      });
      if (clickedBtn) persistState();
    }

    // Update checklist progress after an individual item changes.
    function toggleChecklistItem(checkbox) {
      if (!checkbox) return;
      const id = checkbox.dataset.checkId;
      if (id) appState.checklist[id] = checkbox.checked;
      renderChecklist();
      persistState();
    }

    // Reconcile checklist inputs, completed-row styling, and the progress bar.
    function renderChecklist() {
      const inputs = document.querySelectorAll(`#checklist-items input[type="checkbox"]`);
      let done = 0;
      const total = inputs.length;
      inputs.forEach(function (inp) {
        const id = inp.dataset.checkId;
        const checked = Boolean(id && appState.checklist[id]);
        inp.checked = checked;
        if (checked) done += 1;
        const row = inp.closest(`.check-row`);
        if (row) row.classList.toggle(`is-done`, checked);
      });

      const progressLabel = document.getElementById(`checklist-progress`);
      if (progressLabel) progressLabel.textContent = done + ` de ` + total + ` concluídos`;
      const fill = document.getElementById(`checklist-fill`);
      if (fill && total > 0) fill.style.transform = `scaleX(` + (done / total) + `)`;
    }

    // Require a second click before clearing all checklist items.
    function resetChecklist(btn) {
      if (!btn) return;
      if (btn.dataset.armed !== `true`) {
        btn.dataset.armed = `true`;
        btn.textContent = `Confirmar limpeza`;
        return;
      }
      btn.dataset.armed = `false`;
      btn.textContent = `Desmarcar lista`;
      Object.keys(appState.checklist).forEach(function (k) {
        appState.checklist[k] = false;
      });
      renderChecklist();
      const status = document.getElementById(`checklist-status`);
      if (status) status.textContent = `Lista reiniciada.`;
      persistState();
    }

    // Allow keyboard navigation between Lectio Divina tabs using arrow keys.
    function setupLectioTabKeyboard() {
      document.querySelectorAll(`.lectio-tab`).forEach(function (tab) {
        tab.addEventListener(`keydown`, function (event) {
          if (![`ArrowLeft`, `ArrowRight`, `Home`, `End`].includes(event.key)) return;

          const tabs = Array.from(tab.parentElement.querySelectorAll(`.lectio-tab`));
          const currentIndex = tabs.indexOf(tab);
          let nextIndex = currentIndex;

          if (event.key === `ArrowRight`) nextIndex = (currentIndex + 1) % tabs.length;
          if (event.key === `ArrowLeft`) nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          if (event.key === `Home`) nextIndex = 0;
          if (event.key === `End`) nextIndex = tabs.length - 1;

          event.preventDefault();
          const encounterMatch = tab.id.match(/^lectio-tab-(\d+)-(\d+)$/);
          if (!encounterMatch) return;
          const encounterNum = Number(encounterMatch[1]);
          selectLectio(encounterNum, nextIndex, tabs[nextIndex]);
          tabs[nextIndex].focus();
        });
      });
    }

    // Reveal sections on entry and update the active page navigation while scrolling.
    function setupScrollSpyAndReveals() {
      document.documentElement.classList.add(`js-reveal`);
      const reveals = document.querySelectorAll(`.reveal-item`);
      let revealObs = null;

      // Restored scroll positions can start below a section before the observer sees it.
      function revealPassedItems() {
        reveals.forEach(function (el) {
          if (el.getBoundingClientRect().bottom <= 0) {
            el.classList.add(`is-visible`);
            if (revealObs) revealObs.unobserve(el);
          }
        });
      }

      if (typeof IntersectionObserver !== 'undefined') {
        revealObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add(`is-visible`);
              revealObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0 });
        reveals.forEach(function (el) { revealObs.observe(el); });
        revealPassedItems();
        window.addEventListener(`pageshow`, function () {
          window.requestAnimationFrame(revealPassedItems);
        });

        const sections = [`paroquia`, `atendimento`, `celebracao`, `preparacao`, `formacao`, `simbolos`, `pastoral`];
        const navObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.id === `atendimento` ? `paroquia` : entry.target.id;
              document.querySelectorAll(`[data-nav]`).forEach(function (link) {
                link.classList.toggle(`is-active`, link.dataset.nav === id);
              });
            }
          });
        }, { rootMargin: `-25% 0px -60% 0px`, threshold: 0 });

        sections.forEach(function (id) {
          const sec = document.getElementById(id);
          if (sec) navObs.observe(sec);
        });
      } else {
        reveals.forEach(function (el) { el.classList.add(`is-visible`); });
      }
    }

    // Initialize only the interactive features present on the current page.
    async function initApp() {
      applyParishInformation();
      setupLectioTabKeyboard();
      if (document.querySelector(`.rite-moment`)) {
        focusRiteMoment(appState.riteIndex, true);
        setRiteView(appState.riteView);
        setRiteFormat(appState.riteFormat);
      }
      if (document.getElementById(`symbol-detail-card`)) {
        selectSymbol(appState.activeSymbol, null);
      }
      if (document.getElementById(`checklist-items`)) {
        renderChecklist();
      }
      setupScrollSpyAndReveals();

      if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }

      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
        window.notebookAppApi.notifyAppReady();
      }
    }

    // Wait until each page's markup exists before attaching behavior.
    document.addEventListener(`DOMContentLoaded`, initApp);