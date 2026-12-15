/* Kevin Chen — portfolio, direction A. Vanilla JS, no dependencies. */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS = [
    {
      slug: 'hokkaido', title: 'Hokkaido', kicker: 'Commande en ligne', year: '2026',
      stack: ['Next.js', 'Prisma', 'PostgreSQL', 'ESC/POS', 'Docker', 'VPS OVH'],
      stackLine: 'Next.js · Prisma · PostgreSQL<br>ESC/POS · VPS OVH',
      summary: "Commande en ligne pour un restaurant : du panier au ticket imprimé en cuisine, déployé sur un VPS OVH.",
      role: 'Conception, développement, déploiement, audit', type: 'Produit client',
      context: "Le restaurant prend commande en ligne. Il fallait un parcours simple côté client, un back-office lisible côté salle, et surtout que chaque commande arrive en cuisine sans ressaisie.",
      done: [
        "<b>Application Next.js</b> avec Prisma et PostgreSQL : carte, panier, suivi des commandes.",
        "<b>Tickets cuisine en ESC/POS</b>, générés directement par le flux de commande.",
        "<b>Déploiement conteneurisé</b> sur un VPS OVH.",
        "<b>Audit de sécurité complet</b> avant la mise en service."
      ],
      result: "Une commande cesse d'être un message dans un téléphone : elle devient un ticket imprimé et un état en base. C'est le projet où j'ai relié une application web à du matériel, en production."
    },
    {
      slug: 'botanicare-k8s', title: 'Botanicare K8s', kicker: 'Migration plateforme', year: '2026',
      stack: ['k3s', 'Helm', 'Vault', 'ingress-nginx', 'Docker'],
      stackLine: 'k3s · Helm · Vault<br>ingress-nginx',
      summary: "Sortir Botanicare d'Azure App Service pour un cluster k3s, sans casser le déploiement ni les secrets.",
      role: 'Migration, chart Helm, secrets, ingress', type: 'Projet personnel',
      context: "Botanicare tournait sur Azure App Service. L'objectif : reprendre la main sur l'exécution, les secrets et l'entrée réseau, dans un cluster k3s.",
      done: [
        "<b>Chart Helm ombrelle</b> pour l'ensemble des services de l'application.",
        "<b>Secrets externalisés</b> dans Vault, plus aucun secret dans le pipeline.",
        "<b>ingress-nginx</b> comme point d'entrée unique du cluster.",
        "<b>Images construites localement</b> puis chargées dans le cluster."
      ],
      result: "Le déploiement entier tient dans un chart. On peut recréer la plateforme depuis Git, et les secrets ne suivent plus le code."
    },
    {
      slug: 'fleet', title: 'Fleet homelab', kicker: 'Auto-hébergement', year: '2026',
      stack: ['Raspberry Pi 4', 'Tailscale', 'Nginx Proxy Manager', 'Authentik', 'UFW'],
      stackLine: 'Tailscale · NPM<br>Authentik · UFW',
      summary: "Trois machines, un rôle par nœud, une entrée unique. Un homelab qui tient sans exposition publique.",
      role: 'Architecture, réseau, authentification', type: 'Homelab',
      context: "Trois machines — un Raspberry Pi 4, un ThinkPad et un HP — à faire cohabiter comme un petit datacenter, sans ouvrir de ports sur Internet.",
      done: [
        "<b>Mesh Tailscale</b> entre les trois nœuds, un rôle par machine.",
        "<b>Nginx Proxy Manager</b> comme entrée unique et terminaison TLS.",
        "<b>Authentik en OIDC</b> devant les services qui le supportent.",
        "<b>Firewall UFW</b> et principes de moindre exposition."
      ],
      result: "Un parc personnel qui se comporte comme une infrastructure : accès nommés, authentification centralisée, surface d'attaque réduite."
    },
    {
      slug: 'kubequest', title: 'Kubequest', kicker: 'Cluster de zéro', year: '2025',
      stack: ['AWS', 'kubeadm', 'Calico', 'ArgoCD', 'cert-manager', 'OPA Gatekeeper'],
      stackLine: 'AWS · kubeadm · Calico<br>ArgoCD · OPA',
      summary: "Un cluster Kubernetes monté de zéro sur quatre EC2 ARM64 : GitOps, certificats, observabilité, politiques.",
      role: 'Construction du cluster et de la chaîne GitOps', type: "Projet d'école",
      context: "Monter un cluster sans service managé : quatre instances EC2 ARM64, et tout le reste à la main, de l'initialisation des nœuds aux politiques d'admission.",
      done: [
        "<b>kubeadm et Calico</b> sur quatre nœuds ARM64.",
        "<b>ArgoCD</b> pour le déploiement GitOps et <b>cert-manager</b> pour les certificats.",
        "<b>Prometheus, Grafana et Loki</b> pour l'observabilité.",
        "<b>OPA Gatekeeper</b> pour les politiques, <b>GitHub Actions</b> pour la CI/CD."
      ],
      result: "Un cluster reproductible, où l'état désiré vit dans Git et où une politique peut refuser un déploiement non conforme."
    },
    {
      slug: 'terracloud', title: 'TerraCloud', kicker: 'Infra as code', year: '2025',
      stack: ['Terraform', 'Azure', 'Ansible', 'Docker', 'k6', 'GitHub Actions'],
      stackLine: 'Terraform · Azure<br>Ansible · k6',
      summary: "La même application Laravel, livrée en IaaS et en PaaS, décrite en Terraform et testée en charge.",
      role: 'Terraform, Ansible, CI/CD, tests de charge', type: "Projet d'école",
      context: "Comparer deux manières d'héberger la même application Laravel sur Azure : une VM que l'on administre, et un PaaS que l'on configure.",
      done: [
        "<b>Terraform</b> pour le VNet, le NSG, la VM Debian 12, la Web App et le MySQL managé.",
        "<b>Ansible</b> pour Docker et les compose sur la partie IaaS.",
        "<b>CI/CD GitHub Actions</b> sur les deux chemins.",
        "<b>k6</b> pour mesurer le comportement en charge."
      ],
      result: "Deux stacks, un même code d'infrastructure. La différence se lit dans le temps d'exploitation, pas dans le diagramme."
    },
    {
      slug: 'runlog', title: 'Runlog', kicker: 'Produit local', year: '2026',
      stack: ['Bun', 'React 19', 'd3', 'MapLibre', 'Docker'],
      stackLine: 'Bun · React 19<br>d3 · MapLibre',
      summary: "Suivi d'entraînement hors-ligne : import Strava et Apple Health, analyse de charge, planification.",
      role: 'Produit, front-end, visualisation, conteneurisation', type: 'Projet personnel',
      context: "Mes données d'entraînement sont dispersées entre Strava et Apple Health. Runlog les rapatrie, les garde en local et les rend lisibles.",
      done: [
        "<b>Import Strava et Apple Health</b> dans une base locale.",
        "<b>Analyse de charge</b> et planification des semaines.",
        "<b>Visualisations d3 et cartes MapLibre</b> pour les traces.",
        "<b>Bun, React 19 et Docker</b> pour l'exécution."
      ],
      result: "Un outil qui fonctionne sans dépendre d'un cloud, et qui répond à une question simple : est-ce que j'en fais trop cette semaine ?"
    }
  ];

  const list = $('[data-project-list]');
  if (list) {
    list.innerHTML = PROJECTS.map((p, i) => `
      <a class="project-row" href="#work-${p.slug}" data-project="${p.slug}" style="--i:${i}">
        <span class="project-row__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="project-row__main">
          <span class="project-row__title">${p.title} <small class="mono">${p.kicker}</small></span>
          <span class="project-row__desc">${p.summary}</span>
        </span>
        <span class="project-row__stack">${p.stackLine}</span>
        <span class="project-row__year">${p.year}</span>
        <span class="project-row__arrow" aria-hidden="true">↗</span>
      </a>`).join('');
  }

  /* opening */
  const veil = $('#veil');
  const booted = sessionStorage.getItem('kc-dir-booted') === '1';
  if (reduce || booted) {
    veil?.classList.add('is-gone');
    document.body.classList.add('is-ready');
  } else {
    document.body.classList.add('is-locked');
    window.setTimeout(() => {
      document.body.classList.add('is-ready');
      veil?.classList.add('is-gone');
      document.body.classList.remove('is-locked');
      sessionStorage.setItem('kc-dir-booted', '1');
    }, 520);
  }

  /* reveal */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => reduce ? el.classList.add('is-in') : io.observe(el));

  /* header + progress */
  const hdr = $('#hdr');
  const progress = $('#progress');
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    hdr?.classList.toggle('is-scrolled', y > 20);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('#menuBtn');
  menuBtn?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Fermer' : 'Menu';
  });
  $$('.nav a').forEach((a) => a.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
    if (menuBtn) menuBtn.textContent = 'Menu';
  }));

  const navLinks = $$('.nav a');
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((l) => l.removeAttribute('aria-current'));
      navLinks.find((l) => l.getAttribute('href') === `#${e.target.id}`)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-42% 0px -48% 0px' });
  ['systemes', 'travaux', 'parcours', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) secIO.observe(el);
  });

  /* cursor + magnets */
  if (matchMedia('(pointer:fine)').matches && !reduce) {
    const cur = $('#cursor');
    document.body.classList.add('has-cursor');
    let x = 0, y = 0, cx = 0, cy = 0, live = false;
    const loop = () => {
      cx += (x - cx) * .2;
      cy += (y - cy) * .2;
      if (cur) cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      if (!live) { cur?.classList.add('is-on'); live = true; }
    }, { passive: true });
    document.addEventListener('pointerover', (e) => {
      if (e.target.closest('a,button')) cur?.classList.add('is-hot');
    });
    document.addEventListener('pointerout', (e) => {
      if (e.target.closest('a,button')) cur?.classList.remove('is-hot');
    });
    requestAnimationFrame(loop);
  }

  $$('[data-magnet]').forEach((el) => {
    if (reduce || !matchMedia('(pointer:fine)').matches) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-6, Math.min(6, (e.clientX - r.left - r.width / 2) * .16));
      const dy = Math.max(-6, Math.min(6, (e.clientY - r.top - r.height / 2) * .16));
      el.style.transform = `translate(${dx}px,${dy}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* active chapter draw */
  const chapters = $$('[data-chapter]');
  if (chapters.length) {
    const chIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting));
    }, { threshold: .35, rootMargin: '-10% 0px -20% 0px' });
    chapters.forEach((c) => chIO.observe(c));
  }

  /* project sheet */
  const sheet = $('#sheet');
  const sheetScroll = $('#sheetScroll');
  const sheetTitle = $('#sheetTitle');
  const sheetLede = $('#sheetLede');
  const sheetIdx = $('#sheetIdx');
  const sheetMain = $('#sheetMain');
  const sheetSide = $('#sheetSide');
  const sheetNext = $('#sheetNext');
  const sheetClose = $('#sheetClose');
  let lastFocus = null;
  let current = 0;

  const fillSheet = (i) => {
    const p = PROJECTS[i];
    current = i;
    if (sheetIdx) sheetIdx.textContent = `Dossier ${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    if (sheetTitle) sheetTitle.textContent = p.title;
    if (sheetLede) sheetLede.textContent = p.summary;
    if (sheetMain) sheetMain.innerHTML = `
      <section><h3>Contexte</h3><p>${p.context}</p></section>
      <section><h3>Ce qui a été fait</h3><ul>${p.done.map((d) => `<li>${d}</li>`).join('')}</ul></section>
      <section><h3>Ce que j'en retiens</h3><p>${p.result}</p></section>`;
    if (sheetSide) sheetSide.innerHTML = `
      <dl>
        <div><dt>Rôle</dt><dd>${p.role}</dd></div>
        <div><dt>Type</dt><dd>${p.type}</dd></div>
        <div><dt>Année</dt><dd>${p.year}</dd></div>
        <div><dt>Stack</dt><dd>${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</dd></div>
      </dl>`;
    if (sheetNext) sheetNext.innerHTML = `${PROJECTS[(i + 1) % PROJECTS.length].title} <span aria-hidden="true">→</span>`;
  };

  const openSheet = (slug, trigger) => {
    const i = PROJECTS.findIndex((p) => p.slug === slug);
    if (i < 0 || !sheet) return;
    lastFocus = trigger || document.activeElement;
    fillSheet(i);
    if (sheetScroll) sheetScroll.scrollTop = 0;
    sheet.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => sheet.classList.add('is-open'));
    window.setTimeout(() => sheetClose?.focus({ preventScroll: true }), 100);
    if (location.hash !== `#work-${slug}`) history.pushState({ slug }, '', `#work-${slug}`);
  };

  const closeSheet = () => {
    if (!sheet || !sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(() => { if (sheet) sheet.hidden = true; }, 560);
    if (location.hash.startsWith('#work-')) history.replaceState(null, '', '#travaux');
    lastFocus?.focus?.({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-project]');
    if (link) {
      e.preventDefault();
      openSheet(link.dataset.project, link);
    }
    if (e.target.closest('[data-sheet-backdrop]')) closeSheet();
  });

  sheetClose?.addEventListener('click', closeSheet);
  sheetNext?.addEventListener('click', () => {
    fillSheet((current + 1) % PROJECTS.length);
    sheetScroll?.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#work-${PROJECTS[current].slug}`);
    sheetTitle?.focus?.({ preventScroll: true });
  });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSheet();
      document.body.classList.remove('nav-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
      if (menuBtn) menuBtn.textContent = 'Menu';
    }
    if (e.key !== 'Tab' || !sheet?.classList.contains('is-open')) return;
    const f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', sheet).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  addEventListener('popstate', () => {
    if (location.hash.startsWith('#work-')) openSheet(location.hash.slice(6));
    else closeSheet();
  });

  if (location.hash.startsWith('#work-')) {
    const slug = location.hash.slice(6);
    window.setTimeout(() => openSheet(slug), reduce ? 0 : 700);
  }

})();
