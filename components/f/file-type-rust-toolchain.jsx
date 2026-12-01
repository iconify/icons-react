import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a4dtq9bvh {
  d: path("M15.98 2.01a.4.4 0 0 0-.34.19l-.73 1.18l-.35.02l-.94-1.01a.4.4 0 0 0-.67.13l-.48 1.29l-.32.1l-1.13-.8a.44.44 0 0 0-.64.27l-.21 1.36l-.33.14l-1.26-.56a.4.4 0 0 0-.56.37l.06 1.4l-.27.21l-1.34-.32a.42.42 0 0 0-.49.48l.33 1.34l-.22.27l-1.4-.05a.4.4 0 0 0-.37.56l.57 1.26l-.17.3l-1.36.2a.43.43 0 0 0-.27.65l.8 1.13l-.1.37l-1.29.48a.4.4 0 0 0-.13.67l1.01.94l-.02.35l-1.18.73a.43.43 0 0 0 0 .7l1.18.72l.02.34l-1.01.94a.4.4 0 0 0 .13.67l1.29.51l.1.32L3.1 21a.43.43 0 0 0 .27.64l1.36.22l.17.3l-.57 1.25a.4.4 0 0 0 .38.57l1.4-.06l.2.27l-.32 1.34a.42.42 0 0 0 .49.48l1.34-.32l.27.22l-.06 1.39a.4.4 0 0 0 .56.37l1.26-.56l.3.16l.21 1.37a.43.43 0 0 0 .65.27l1.12-.8l.33.1l.48 1.29a.4.4 0 0 0 .67.13l.94-1.02l.34.03l.73 1.18a.43.43 0 0 0 .7 0l.72-1.18l.35-.03l.94 1.02a.4.4 0 0 0 .67-.13l.48-1.29l.32-.1l1.13.8a.44.44 0 0 0 .64-.27l.21-1.37l.3-.16l1.26.56a.4.4 0 0 0 .56-.37l-.05-1.4l.27-.2l1.34.31a.42.42 0 0 0 .48-.48l-.32-1.34l.21-.27l1.4.06a.4.4 0 0 0 .37-.57l-.48-1.26l.16-.3l1.37-.2a.43.43 0 0 0 .26-.65l-.8-1.13l.1-.32l1.3-.48a.4.4 0 0 0 .13-.67l-1.02-.94l.03-.35l1.18-.72a.43.43 0 0 0 0-.7l-1.18-.72l-.03-.35l1.02-.94a.4.4 0 0 0-.14-.67l-1.28-.48l-.11-.32l.8-1.13a.44.44 0 0 0-.26-.64l-1.37-.22l-.16-.35l.56-1.26a.4.4 0 0 0-.37-.56l-1.37.06l-.22-.27l.33-1.34a.42.42 0 0 0-.49-.49l-1.34.33l-.26-.22l.05-1.4a.4.4 0 0 0-.56-.37l-1.3.54l-.29-.16l-.21-1.37a.43.43 0 0 0-.64-.27l-1.13.8l-.35-.07l-.48-1.29a.4.4 0 0 0-.67-.13l-.94 1.01l-.35-.02l-.72-1.18a.4.4 0 0 0-.38-.19m0 2.47a.8.8 0 0 1 .8.83c0 1.1-1.65 1.1-1.65 0a.8.8 0 0 1 .85-.83m1.9 1.36a10.3 10.3 0 0 1 7.03 5.02l-1 2.22a.76.76 0 0 0 .38 1l1.9.82c.06.6 0 1.77 0 1.77a10.4 10.4 0 0 1-1.98 5.34a14 14 0 0 1-.9 1.1l-1.78-.38a.8.8 0 0 0-.9.6l-.44 1.95a10.2 10.2 0 0 1-8.55-.05l-.43-1.96a.8.8 0 0 0-.9-.6l-1.72.38c-.33-.32-.89-1.04-.89-1.04a10 10 0 0 1-1.6-3.27s-.12-.4-.17-.6l-.05-.23a6 6 0 0 1-.1-.7q-.05-.14-.06-.35c-.03-.19-.06-.83-.06-.94v-.35l.03-.4l.03-.35l1.8-.8A.75.75 0 0 0 7.88 13l-.91-2.06a10 10 0 0 1 1.31-1.85s.24-.27.32-.35q.23-.24.51-.48l.06-.06A10 10 0 0 1 14 5.84l1.29 1.34a.76.76 0 0 0 1.07.03zM6.05 12.01a1 1 0 0 1 .43.13a.83.83 0 0 1-.49 1.53a.83.83 0 0 1-.8-.83a.84.84 0 0 1 .86-.83m19.86.03a.8.8 0 0 1 .8.83c0 1.1-1.66 1.1-1.66 0a.86.86 0 0 1 .86-.83M9.8 23.75a.8.8 0 0 1 .8.83c0 1.1-1.67 1.1-1.67 0a.86.86 0 0 1 .86-.83m12.36.03a.8.8 0 0 1 .8.83c0 1.1-1.66 1.1-1.66 0a.84.84 0 0 1 .86-.83");
}

.aj31wwb0n {
  d: path("m14.48 10.67l-.21-.22l-1.9-1.93l-.22-.21a.5.5 0 0 0-.75 0l-2.33 2.33a.55.55 0 0 0 0 .78l.37.37c.43-.64 1.26-1.28.62-1.9c.64.65-.19 1.29-.62 1.9l1.96 1.96a.5.5 0 0 0 .37.16h.11l.22-.1q.04-.03.05-.06l2.33-2.33l.08-.1a.5.5 0 0 0-.08-.65");
}

.bn5yv699b {
  d: path("m12.74 8.28l1.88 1.88c2.17-1.45 3.37-.24 1.71-1.9c-1.15-1.16-2.6-.62-3.59.02");
}

.ehtq0jw7k {
  d: path("m18.56 15.33l1.2-1.2a3.5 3.5 0 0 0 2.71-.06a.34.34 0 0 0 .1-.53l-2.14-2.15a.64.64 0 0 1 0-.94l2.15-2.14a.33.33 0 0 0-.1-.54a3.47 3.47 0 0 0-4.7 4.37l-1.23 1.24z");
}

.eu6hzkbdy {
  d: path("m16.25 13.64l-1.66-1.66l-1.98 1.99l9.75 9.75a.46.46 0 0 0 .65 0l1.36-1.36a.44.44 0 0 0 0-.65l-6.11-6.1z");
}

.hnguna-ln {
  stop-color: var(--svg-color--8d684c, #8d684c);
}

.if_3bkzhf {
  d: path("M9.23 12.38h.13l-.13-.13z");
}

.iyd87np1j {
  stop-color: var(--svg-color--817871, #817871);
}

.jfed5ub3o {
  stop-color: var(--svg-color--867162, #867162);
}

.nbkkoz1gc {
  d: path("M9.8 17.85L11.93 20a.64.64 0 0 1 0 .94l-2.15 2.14a.33.33 0 0 0 .1.54a3.46 3.46 0 0 0 4.7-4.35l1.34-1.34l-1.98-1.98l-1.32 1.31a3.6 3.6 0 0 0-2.73.06a.34.34 0 0 0-.1.53");
}

.r8s1cobad {
  d: path("m10.46 14.26l.4-.4l-1.47-1.48h-.13l.02-.13l-.3-.3l-.4.4l-.24-.2a.55.55 0 0 0-.77 0l-.11.1a.55.55 0 0 0 0 .78l2.33 2.33a.55.55 0 0 0 .78 0l.1-.1a.55.55 0 0 0 0-.78z");
}

.ra5ksubea {
  d: path("m23.49 9.38l-1.8 1.8a.4.4 0 0 0 0 .5l1.37 1.37a.36.36 0 0 0 .54-.02a3.5 3.5 0 0 0 .45-3.54a.36.36 0 0 0-.56-.1");
}

.rw1y23b0q {
  stop-color: var(--svg-color--7e7c7a, #7e7c7a);
}

.sx75em_0g {
  stop-color: var(--svg-color--965c30, #965c30);
}

.ua0yixyyu {
  stop-color: var(--svg-color--7d7d7d, #7d7d7d);
}

.v_-03ifmw {
  stop-color: var(--svg-color--a04f12, #a04f12);
}

.z91bbhbat {
  d: path("M8.77 18.36a3.5 3.5 0 0 0-.45 3.54a.36.36 0 0 0 .59.1l1.8-1.79a.4.4 0 0 0 0-.5l-1.37-1.37a.4.4 0 0 0-.57.02");
}
</style><g transform="translate(.15 .15)scale(.98886)"><defs><radialGradient id="SVGzfaO3chZ" cx="19.61" cy="11.4" r="3.53" gradientUnits="userSpaceOnUse"><stop offset="0" class="ua0yixyyu"/><stop offset=".27" class="rw1y23b0q"/><stop offset=".45" class="iyd87np1j"/><stop offset=".61" class="jfed5ub3o"/><stop offset=".75" class="hnguna-ln"/><stop offset=".89" class="sx75em_0g"/><stop offset="1" class="v_-03ifmw"/></radialGradient><radialGradient id="SVGHc0BpdWw" cx="18.56" cy="17.92" r="5.95" href="#SVGzfaO3chZ"/><radialGradient id="SVGfYo2HeGf" cx="22.97" cy="11.23" r="1.68" href="#SVGzfaO3chZ"/><radialGradient id="SVGMdtMceKp" cx="12.81" cy="19.94" r="3.58" href="#SVGzfaO3chZ"/><radialGradient id="SVGMMllNWvw" cx="9.41" cy="20.18" r="1.69" href="#SVGzfaO3chZ"/><radialGradient id="SVGsEjjtcTZ" cx="9.29" cy="12.32" r=".07" href="#SVGzfaO3chZ"/><radialGradient id="SVGFaZtMdUP" cx="9.08" cy="13.74" r="1.78" href="#SVGzfaO3chZ"/><radialGradient id="SVGbEcorcMf" cx="14.93" cy="8.87" r="1.79" href="#SVGzfaO3chZ"/><radialGradient id="SVGloStFesJ" cx="11.78" cy="11.03" r="2.88" href="#SVGzfaO3chZ"/><radialGradient id="SVGAulAycck" cx="16" cy="16" r="14" href="#SVGzfaO3chZ"/></defs><path fill="url(#SVGzfaO3chZ)" class="ehtq0jw7k"/><path fill="url(#SVGHc0BpdWw)" class="eu6hzkbdy"/><path fill="url(#SVGfYo2HeGf)" class="ra5ksubea"/><path fill="url(#SVGMdtMceKp)" class="nbkkoz1gc"/><path fill="url(#SVGMMllNWvw)" class="z91bbhbat"/><path fill="url(#SVGsEjjtcTZ)" class="if_3bkzhf"/><path fill="url(#SVGFaZtMdUP)" class="r8s1cobad"/><path fill="url(#SVGbEcorcMf)" class="bn5yv699b"/><path fill="url(#SVGloStFesJ)" class="aj31wwb0n"/><path fill="url(#SVGAulAycck)" class="a4dtq9bvh"/></g>`,
		"fallback": "vscode-icons:file-type-rust-toolchain",
	});
}

export default Component;
