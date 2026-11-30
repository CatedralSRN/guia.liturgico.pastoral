    /*
     * Shared interactions for index.html and celebracao.html.
     * Each feature checks for its own page elements so both pages can use this file.
     */

    // Content for the two Lectio Divina panels, indexed by encounter and step.
    const LECTIO_DATA = {
      1: [
        `<strong>O que o texto diz?</strong> Jesus ressuscitado envia os onze discípulos com toda autoridade no céu e na terra: fazer discípulos entre todas as nações, batizá-los em nome do Pai, do Filho e do Espírito Santo e ensinar tudo o que ordenou, prometendo estar conosco todos os dias.`,
        `<strong>O que Deus nos fala?</strong> O Batismo não nasce de uma simples iniciativa social, mas de um mandato do próprio Jesus. Ao pedir o Batismo para uma criança, a família e a comunidade participam dessa mesma missão de fazer discípulos na companhia viva do Senhor.`,
        `<strong>O que respondemos ao Senhor?</strong> "Senhor Jesus, Tu prometeste estar conosco todos os dias até o fim dos tempos. Agradecemos pelo nosso próprio Batismo e Te confiamos estas crianças, seus pais e seus padrinhos."`,
        `<strong>Compromisso concreto:</strong> Acolher o Batismo como o primeiro passo de um discipulado que continua em casa pela oração diária, pela leitura do Evangelho e pela participação na comunidade.`
      ],
      2: [
        `<strong>O que o texto diz?</strong> São Paulo dobra os joelhos diante do Pai, de quem toda família no céu e na terra recebe o nome, pedindo que Ele nos fortaleça interiormente pelo Espírito e que Cristo habite pela fé em nossos corações, enraizados e alicerçados no amor.`,
        `<strong>O que Deus nos fala?</strong> Toda família encontra sua força verdadeira quando deixa Cristo habitar o lar pela fé. É nesse chão firme do amor que pais e padrinhos sustentam o crescimento humano e espiritual da criança.`,
        `<strong>O que respondemos ao Senhor?</strong> "Pai de bondade, fortalece pelo teu Espírito o interior de nossas famílias. Que Cristo habite em nossas casas pela fé, pela paciência e pelo amor gratuito."`,
        `<strong>Compromisso concreto:</strong> Cultivar no dia a dia gestos simples que revelem a presença de Cristo no lar, além da proximidade verdadeira entre padrinhos, afilhados e pais.`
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

    // Store current interface choices; values reset on reload until persistence is implemented.
    let appState = {
      riteIndex: 0,
      riteView: `full`,
      riteFormat: `multiple`,
      riteMassWording: `multiple`,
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

      const moments = document.querySelectorAll(`.rite-moment`);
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

    // Move the rite focus one step forward or backward.
    function stepRite(delta) {
      focusRiteMoment(appState.riteIndex + delta, false);
    }

    // Switch between the complete ritual text and the response-focused reading view.
    function setRiteView(mode) {
      appState.riteView = mode === `responses` ? `responses` : `full`;
      const container = document.getElementById(`rite-moments`);
      if (container) container.setAttribute(`data-view`, appState.riteView);
      const btnFull = document.getElementById(`btn-view-full`);
      const btnResp = document.getElementById(`btn-view-responses`);
      if (btnFull) btnFull.setAttribute(`aria-pressed`, appState.riteView === `full` ? `true` : `false`);
      if (btnResp) btnResp.setAttribute(`aria-pressed`, appState.riteView === `responses` ? `true` : `false`);
      persistState();
    }

    // Select a celebration format and reveal only its matching guide and rite wording.
    function setRiteFormat(mode) {
      appState.riteFormat = mode === `single` || mode === `mass` ? mode : `multiple`;
      const moments = document.getElementById(`rite-moments`);
      if (moments) moments.setAttribute(`data-format`, appState.riteFormat);

      document.querySelectorAll(`[data-rite-format]`).forEach(function (button) {
        const isCurrent = button.dataset.riteFormat === appState.riteFormat;
        button.classList.toggle(`is-current`, isCurrent);
        button.setAttribute(`aria-pressed`, isCurrent ? `true` : `false`);
      });
      document.querySelectorAll(`[data-format-panel]`).forEach(function (panel) {
        panel.hidden = panel.dataset.formatPanel !== appState.riteFormat;
      });
      document.querySelectorAll(`[data-mass-wording]`).forEach(function (button) {
        const isCurrent = button.dataset.massWording === appState.riteMassWording;
        button.classList.toggle(`is-current`, isCurrent);
        button.setAttribute(`aria-pressed`, isCurrent ? `true` : `false`);
      });
      updateRiteWording();
      updateRiteFormatStatus();
      document.querySelectorAll(`[data-rite-only]`).forEach(function (item) {
        item.hidden = item.dataset.riteOnly === `mass`
          ? appState.riteFormat !== `mass`
          : appState.riteFormat === `mass`;
      });
      persistState();
    }

    // Choose singular or plural wording when the baptism is celebrated during Mass.
    function setMassWording(mode) {
      appState.riteMassWording = mode === `single` ? `single` : `multiple`;
      updateRiteWording();
      updateRiteFormatStatus();
      document.querySelectorAll(`[data-mass-wording]`).forEach(function (button) {
        const isCurrent = button.dataset.massWording === appState.riteMassWording;
        button.classList.toggle(`is-current`, isCurrent);
        button.setAttribute(`aria-pressed`, isCurrent ? `true` : `false`);
      });
      persistState();
    }

    // Apply the selected singular/plural text variants throughout the rite.
    function updateRiteWording() {
      const wording = appState.riteFormat === `single` ||
        (appState.riteFormat === `mass` && appState.riteMassWording === `single`)
        ? `single`
        : `multiple`;
      document.querySelectorAll(`[data-wording]`).forEach(function (item) {
        item.hidden = item.dataset.wording !== wording;
      });
    }

    // Announce the active format so the user can see which rite is currently displayed.
    function updateRiteFormatStatus() {
      const status = document.getElementById(`rite-format-status`);
      if (!status) return;

      if (appState.riteFormat === `mass`) {
        const quantity = appState.riteMassWording === `single` ? `uma criança` : `várias crianças`;
        status.textContent = `Versão ativa: Batismo na Missa — ` + quantity + `.`;
      } else if (appState.riteFormat === `single`) {
        status.textContent = `Versão ativa: Batismo de uma criança.`;
      } else {
        status.textContent = `Versão ativa: Batismo de várias crianças.`;
      }
    }

    // Render a selected Lectio Divina reflection and update its tab state.
    function selectLectio(encounterNum, stepIdx, clickedBtn) {
      const panel = document.getElementById(`lectio-panel-` + encounterNum);
      const list = LECTIO_DATA[encounterNum];
      if (!panel || !list || !list[stepIdx]) return;
      panel.innerHTML = `<p>` + list[stepIdx] + `</p>`;

      if (clickedBtn && clickedBtn.parentElement) {
        const tabs = clickedBtn.parentElement.querySelectorAll(`.lectio-tab`);
        tabs.forEach(function (t) {
          t.setAttribute(`aria-selected`, t === clickedBtn ? `true` : `false`);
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

        const sections = [`paroquia`, `atendimento`, `celebracao`, `preparacao`, `simbolos`];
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