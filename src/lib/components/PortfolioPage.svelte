<script lang="ts">
  import { resolve } from '$app/paths';
  let { section = 'projects' }: { section?: 'home' | 'projects' | 'about' } = $props();
  import { projects, profile, socials, linkedinUrl } from '#lib/config.ts';
  import { onMount } from 'svelte';
  import { copy } from '#lib/portfolio-copy.ts';
  let language = $state<'de' | 'en'>('de');
  const t = $derived(copy[language]);
  const pageTitle = $derived(section === 'home' ? t.home : section === 'projects' ? t.projects : t.about);
  onMount(() => {
    try { if (localStorage.getItem('portfolio-language') === 'en') language = 'en'; } catch {}
  });
  $effect(() => { document.documentElement.lang = language; });
  function setLanguage(next: 'de' | 'en') {
    language = next;
    try { localStorage.setItem('portfolio-language', next); } catch {}
  }
  import LanguageSwitch from '#lib/components/LanguageSwitch.svelte';
  import ThemeToggle from '#lib/components/ThemeToggle.svelte';
  const work = projects.filter((project) => project.visible !== false).sort((a, b) => a.order - b.order);
  const github = socials.find((social) => social.icon === 'github')?.url;
  const details = $derived(t.details);
</script>

<svelte:head>
  <title>{pageTitle} — {profile.name}</title>
  <meta name="description" content={t.meta} />
</svelte:head>

<a class="skip-link" href="#main" lang={language}>{t.skip}</a>
<div class="portfolio" id="top" lang={language}>
  <header>
    <a class="wordmark" href={resolve('/')} aria-label={`${profile.name} – ${t.home}`}>jr<span>.</span></a>
    <nav aria-label={t.navigation}>
      <a href={resolve('/')} aria-current={section === 'home' ? 'page' : undefined}>{t.home}</a>
      <a href={`${resolve('/projekte')}/`} aria-current={section === 'projects' ? 'page' : undefined}>{t.projects}</a>
      <a href={`${resolve('/ueber-mich')}/`} aria-current={section === 'about' ? 'page' : undefined}>{t.about}</a>
    </nav>
    <div class="header-controls"><LanguageSwitch {language} label={t.language} onselect={setLanguage} /><ThemeToggle {language} /></div>
  </header>
  <main id="main">
    {#if section === 'home'}
      <section class="hero" aria-labelledby="intro">
        <p class="eyebrow">{profile.name} · Portfolio</p>
        <h1 id="intro">{t.hero[0]}<br /><span>{t.hero[1]}</span></h1>
        <p class="hero-bio">{t.bio}<br />{t.intro}</p>
        <div class="hero-actions">
          <a class="primary" href={`${resolve('/projekte')}/`}>{t.discover} <span aria-hidden="true">↗</span></a>
          <a class="secondary" href={`${resolve('/ueber-mich')}/`}>{t.about} <span aria-hidden="true">→</span></a>
        </div>
        <div class="hero-note"><span>{t.focus}</span><span>{t.location}</span></div>
      </section>
    {/if}


    {#if section === 'projects'}
    <section class="work" id="projekte" aria-labelledby="work-title">
      <div class="section-title"><div><p class="eyebrow">{t.selected}</p><h1 class="page-title" id="work-title">{t.workTitle}</h1></div><span class="count">{String(work.length).padStart(2, '0')} {t.projects}</span></div>
      <div class="work-grid">
        {#each work as project (project.id)}
          <a class="work-card" href={project.websiteUrl}>
            <div class={`preview preview-${project.id}`} aria-hidden="true">
              <span class="preview-label">{new URL(project.websiteUrl!).hostname}</span>
              {#if project.id === 'calcphysics'}
                <div class="calculator-art"><span>F = m · a</span><strong>Explore physics.</strong><div>∫ &nbsp; λ &nbsp; Δ &nbsp; ℏ &nbsp; E = mc²</div></div>
              {:else if project.id === 'elecalculate'}
                <svg class="circuit-art" viewBox="0 0 400 220" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M65 65H150M250 65H335V165H65V65M65 100V125M145 165H255" />
                  <path d="M150 50H250V80H150ZM165 155V175M180 150V180M195 155V175M210 150V180M225 155V175" />
                  <circle cx="65" cy="112" r="22" fill="#252d29" />
                  <path d="M54 112H76M65 101V123" />
                  <circle cx="335" cy="65" r="5" fill="currentColor" />
                  <circle cx="335" cy="165" r="5" fill="currentColor" />
                </svg>
              {:else if project.id === 'matrix-playground'}
                <svg class="matrix-art" viewBox="0 0 480 260" fill="none"><g stroke="currentColor" stroke-width="1">{#each Array(9) as _, i}<path d={`M${80+i*30} 30 L${20+i*42} 230 M50 ${35+i*24} L410 ${10+i*28}`} />{/each}</g><path d="M145 180L205 60L350 100L290 220Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2"/><path d="M145 180L350 100M205 60L290 220" stroke="currentColor" stroke-width="2"/><circle cx="245" cy="140" r="5" fill="currentColor"/></svg>
              {:else if project.id === 'scientific-calculator'}
                <div class="calculator-art"><span>∫ &nbsp; sin(x) dx</span><strong>−cos(x) + C</strong><div>√ &nbsp; π &nbsp; ∑ &nbsp; ∞ &nbsp; ƒ(x)</div></div>
              {:else if project.id === 'color-spaces'}
                <div class="color-art"><div></div><div></div><div></div></div>
              {:else}
                <div class="led-art">{#each [32, 68, 45, 90, 57, 110, 78, 126, 98, 145, 116, 160, 138, 178, 155, 192] as height, i}<span style={`--height:${height}px;--hue:${i * 20}`}></span>{/each}</div>
              {/if}
              <span class="preview-open">{t.open} ↗</span>
            </div>
            <div class="card-meta"><p>{details[project.id]?.category}</p><span aria-hidden="true">↗</span></div>
            <h3>{details[project.id]?.title ?? project.title}</h3><p class="description">{details[project.id]?.description ?? project.description}</p>
          </a>
        {/each}
      </div>
    </section>
    {/if}

    {#if section === 'about'}
    <section class="about" id="ueber-mich" aria-labelledby="about-title">
      <p class="eyebrow">{t.about}</p>
      <div><h1 class="page-title" id="about-title">{t.aboutTitle[0]}<br />{t.aboutTitle[1]}</h1><p>{t.aboutText[0]}</p><p>{t.aboutText[1]}</p><div class="tags">{#each t.skills as skill}<span>{skill}</span>{/each}</div></div>
    </section>
    <section class="resume" id="lebenslauf" aria-labelledby="resume-title">
      <p class="eyebrow">{t.resume}</p>
      <div>
        <h2 class="page-title" id="resume-title">{t.education}</h2>
        <ol class="timeline">
          {#each t.educationEntries as entry (entry.start)}
            <li>
              <p class="period"><time datetime={entry.start}>{entry.startLabel}</time>{#if !entry.end} – {t.present}{:else if entry.end !== entry.start} – <time datetime={entry.end}>{entry.endLabel}</time>{/if}</p>
              <h3>{entry.institution}</h3>
              <p>{entry.qualification}</p>
            </li>
          {/each}
        </ol>
        <a class="resume-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer">{t.fullResume} ↗<span class="sr-only"> ({t.newTab})</span></a>
      </div>
    </section>
    {/if}

  </main>
  <footer><a href="#top">{profile.name}<span> © {new Date().getFullYear()}</span></a><div class="footer-socials">{#if github}<a href={github} target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> ({t.newTab})</span></a>{/if}<a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr-only"> ({t.newTab})</span></a></div><a href="#top">{t.top} ↑</a></footer>
</div>

<style>
  .preview-matrix-playground { background:#e0e8da; color:#3d634b; }
  .matrix-art { width:90%; height:80%; }
  .preview-scientific-calculator { background:#e9e5dd; color:#534d42; }
  .preview-color-spaces { background:#e2e5eb; color:#474d61; }
  .color-art { position:relative; width:210px; height:200px; }
  .color-art div { width:145px; height:145px; border-radius:50%; position:absolute; mix-blend-mode:multiply; background:linear-gradient(140deg,#ffbf66,#fa688c); }
  .color-art div:nth-child(2) { left:70px; top:10px; background:linear-gradient(140deg,#9be5bc,#48c4c3); }
  .color-art div:nth-child(3) { left:35px; top:65px; background:linear-gradient(140deg,#aab8ff,#a776db); }
  .preview-led-sorting-algorithms { background:#252d29; color:#e1e7da; }
  .led-art { display:flex; align-items:end; gap:7px; height:200px; }
  .led-art span { width:12px; height:var(--height); background:hsl(var(--hue) 65% 65%); border-radius:3px; }

  .preview-calcphysics { background:#e0e8da; color:#3d634b; }
  .preview-elecalculate { background:#252d29; color:#b5d4a9; }
  .circuit-art { width:80%; height:75%; }

  .hero { padding:80px 0 60px; }
  .hero h1 span { color:var(--green); }
  .hero-bio { max-width:570px; color:var(--soft); font-size:1.1rem; }
  .hero-actions { display:flex; flex-wrap:wrap; align-items:center; gap:16px 28px; margin-top:32px; }
  .primary, .secondary { display:inline-flex; gap:24px; align-items:center; padding:14px 20px; font-size:.875rem; }
  .primary { background:var(--green); color:var(--paper); }
  .secondary { border:1px solid color-mix(in srgb, var(--ink) 25%, transparent); }
  .primary:hover, .secondary:hover { text-decoration:underline; }
  .hero-note { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; margin-top:64px; padding-top:18px; border-top:1px solid color-mix(in srgb, var(--ink) 18%, transparent); font-size:.75rem; color:var(--soft); }
  @media(max-width:700px) { .hero { padding:55px 0 40px; } .hero-note { margin-top:40px; } }

  .footer-socials { display:flex; gap:20px; }
  main { min-height:calc(100svh - 150px); scroll-margin-top:88px; }
  nav a[aria-current='page'] { color:var(--green); text-decoration:underline; text-underline-offset:6px; }
  .page-title { font-size:clamp(2.3rem, 5vw, 4rem); line-height:1.12; margin:16px 0 28px; }
  .about, .resume { border-top:0; padding-top:75px; }

  .resume { display:grid; grid-template-columns:1fr 2fr; gap:40px; padding:60px 0 80px; scroll-margin-top:88px; }
  .resume>.eyebrow { align-self:start; margin-top:10px; }
  .timeline { list-style:none; margin:30px 0; padding:0 0 0 24px; border-left:1px solid color-mix(in srgb, var(--ink) 25%, transparent); }
  .timeline li { position:relative; padding-bottom:32px; }
  .timeline li:last-child { padding-bottom:0; }
  .timeline li::before { content:''; position:absolute; left:-29px; top:8px; width:9px; height:9px; border-radius:50%; background:var(--green); }
  .timeline p { color:var(--soft); font-size:.85rem; }
  .timeline .period { margin-bottom:12px; }
  .resume-link { display:inline-block; padding:10px 0; text-decoration:underline; font-size:.85rem; }
  @media(max-width:700px) { .resume { grid-template-columns:1fr; gap:24px; padding:45px 0; } }

  .header-controls { display:flex; align-items:center; gap:12px; flex-shrink:0; }

  .portfolio { --header-gutter: max(28px, calc((100vw - 1160px) / 2)); --paper: #f6f5ef; --ink: #242b26; --soft: #656c65; --green: #3e624b; background: var(--paper); color: var(--ink); padding: 0 var(--header-gutter); }
  :global([data-theme='dark']) .portfolio { --header-gutter: max(28px, calc((100vw - 1160px) / 2)); --paper: #000; --ink: #e8ece4; --soft: #a6b0a7; --green: #b5d4a9; }
  @media(prefers-color-scheme: dark) { :global(:root:not([data-theme='light'])) .portfolio { --header-gutter: max(28px, calc((100vw - 1160px) / 2)); --paper: #000; --ink: #e8ece4; --soft: #a6b0a7; --green: #b5d4a9; } }
  header { position:sticky; top:0; z-index:20; display:flex; flex-wrap:nowrap; align-items:center; gap:36px; min-height:72px; background:var(--paper); margin-inline:calc(-1 * var(--header-gutter)); padding-inline:var(--header-gutter); border-bottom:1px solid color-mix(in srgb, var(--ink) 18%, transparent); }
  .wordmark { font-size:2.1rem; font-weight:750; letter-spacing:-.1em; margin-right:auto; flex-shrink:0; }.wordmark span { color:var(--green); }
  nav { display:grid; grid-template-columns:6rem 5rem 5.5rem; align-items:center; gap:24px; min-width:0; overflow-x:auto; white-space:nowrap; font-size:.875rem; }
  nav a { display:block; text-align:center; padding:8px 0; }nav a:hover, footer a:hover { color:var(--green); text-decoration:underline; }.eyebrow { text-transform:uppercase; letter-spacing:.14em; font-size:.7rem; font-weight:600; display:flex; align-items:center; gap:10px; }
  h1 { font-size:clamp(3.4rem, 7.5vw, 6.7rem); font-weight:500; line-height:1.03; letter-spacing:-.065em; margin:34px 0; }
  .work { padding:95px 0 80px; scroll-margin-top:88px; }.section-title { display:flex; justify-content:space-between; align-items:end; margin-bottom:35px; }.section-title .page-title { margin-top:16px; }.count { font-size:.75rem; color:var(--soft); }.work-grid { display:grid; grid-template-columns:1fr 1fr; gap:48px 32px; }.work-card { min-width:0; }.preview { height:300px; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; }.preview-label { position:absolute; top:20px; left:22px; text-transform:uppercase; font-size:.6rem; letter-spacing:.13em; opacity:.65; }.preview-open { position:absolute; bottom:18px; right:20px; font-size:.7rem; }.calculator-art { width:70%; display:flex; flex-direction:column; gap:18px; }.calculator-art>span { font-family:Georgia,serif; font-size:1.5rem; }.calculator-art strong { font-family:Georgia,serif; font-size:2.4rem; font-weight:400; letter-spacing:-.04em; }.calculator-art div { border-top:1px solid #bdb7ab; padding-top:18px; font-size:1.1rem; letter-spacing:.2em; }.card-meta { display:flex; justify-content:space-between; align-items:center; margin-top:19px; }.card-meta p { text-transform:uppercase; font-size:.6rem; letter-spacing:.09em; color:var(--soft); }.card-meta>span { font-size:1.4rem; }h3 { font-size:1.55rem; font-weight:500; letter-spacing:-.035em; margin:4px 0 12px; }.description { color:var(--soft); font-size:.9rem; max-width:490px; }.work-card:hover h3 { text-decoration:underline; text-underline-offset:5px; }
  .about { padding:65px 0 80px; display:grid; grid-template-columns:1fr 2fr; gap:40px; scroll-margin-top:88px; }.about>.eyebrow { align-self:start; margin-top:10px; }.about .page-title { margin-bottom:28px; }.about p:not(.eyebrow) { color:var(--soft); max-width:600px; margin-top:18px; }.tags { display:flex; flex-wrap:wrap; gap:9px; margin-top:28px; }.tags span { border:1px solid color-mix(in srgb, var(--ink) 25%, transparent); padding:6px 12px; font-size:.7rem; border-radius:20px; }footer { display:flex; justify-content:space-between; gap:20px; padding:24px 0; border-top:1px solid color-mix(in srgb, var(--ink) 18%, transparent); font-size:.72rem; }footer span { color:var(--soft); }.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
  @media(max-width:700px) { .portfolio { --header-gutter:22px; }header { gap:10px; min-height:64px; }
    .wordmark { font-size:2rem; }
    nav { grid-template-columns:4rem 3.5rem 4rem; gap:8px; font-size:.75rem; }
    .header-controls { gap:4px; }
    .header-controls :global(.theme-toggle) { width:32px; height:36px; padding:4px; }h1 { font-size:clamp(2.8rem, 10vw, 4.8rem); }.work { padding-top:65px; }.work-grid { grid-template-columns:1fr; gap:36px; }.section-title { gap:20px; }.count { white-space:nowrap; }.preview { height:280px; }.about { grid-template-columns:1fr; gap:24px; padding:45px 0; }footer { flex-wrap:wrap; } }
  @media(max-width:400px) {
    .portfolio { --header-gutter:14px; }
    header { gap:8px; }
    .wordmark { font-size:1.8rem; }
    nav { grid-template-columns:3.5rem 3rem 3.5rem; gap:6px; font-size:.65rem; }
  }
</style>
