<script lang="ts">
  let { language, label, onselect }: {
    language: 'de' | 'en';
    label: string;
    onselect: (language: 'de' | 'en') => void;
  } = $props();
</script>

<button
  class="language-switch"
  class:english={language === 'en'}
  type="button"
  aria-label={`${label}: ${language === 'de' ? 'English' : 'Deutsch'}`}
  title={language === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'}
  onclick={() => onselect(language === 'de' ? 'en' : 'de')}
>
  <span class="selection" aria-hidden="true"></span>
  <span class="option" class:active={language === 'de'} lang="de" aria-hidden="true">DE</span>
  <span class="option" class:active={language === 'en'} lang="en" aria-hidden="true">EN</span>
</button>

<style>
  .language-switch {
    --segment: 43px;
    position:relative;
    isolation:isolate;
    display:grid;
    grid-template-columns:repeat(2, var(--segment));
    padding:4px;
    border:1px solid color-mix(in srgb, var(--ink) 16%, transparent);
    border-radius:999px;
    background:color-mix(in srgb, var(--ink) 5%, var(--paper));
    box-shadow:inset 0 1px 3px #0000000a;
  }
  .selection {
    position:absolute;
    z-index:-1;
    left:4px;
    top:4px;
    bottom:4px;
    width:var(--segment);
    border-radius:999px;
    background:var(--green);
    box-shadow:0 2px 6px #00000020, inset 0 1px 0 #ffffff20;
  }
  .english .selection { transform:translateX(100%); }
  .option {
    display:grid;
    place-items:center;
    min-height:34px;
    padding:0;
    border:0;
    border-radius:999px;
    background:transparent;
    color:var(--soft);
    font-size:.7rem;
    font-weight:650;
    letter-spacing:.055em;
    line-height:1;
  }
  .option.active { color:var(--paper); }
  .language-switch:hover .option:not(.active) { color:var(--ink); }
  button:focus-visible { outline:2px solid var(--green); outline-offset:5px; }
  @media(prefers-reduced-motion:no-preference) {
    .selection { transition:transform 360ms cubic-bezier(.22, 1, .36, 1); }
    .option { transition:color 180ms ease; }
    button span { transition:transform 180ms ease; }
    button:active span { transform:scale(.9); }
  }
  @media(max-width:700px) { .language-switch { --segment:34px; padding:3px; } .selection { left:3px; top:3px; bottom:3px; } }
  @media(max-width:400px) { .language-switch { --segment:30px; } .option { font-size:.65rem; } }
</style>
