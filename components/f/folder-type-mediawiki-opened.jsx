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
		"content": `<style>.bkea-xdjw {
  fill-rule: nonzero;
  d: path("M10.55 2.92a4 4 0 0 0 .03 2.9a3 3 0 0 0 1.53 1.48a1 1 0 0 0 .68-.02a3 3 0 0 0 1.75-2.39c.2-1.9-.77-3.4-2.1-4.91a8 8 0 0 0-1.9 2.93");
}

.ej_4zoutg {
  fill-rule: nonzero;
  d: path("M4.4 17.8a3.8 3.8 0 0 0 2.65-1.14a3 3 0 0 0 .78-1.98a1 1 0 0 0-.28-.63a3 3 0 0 0-2.86-.7c-1.83.53-2.85 2-3.72 3.81a8 8 0 0 0 3.42.64");
}

.hh8auwbjn {
  fill-rule: nonzero;
  d: path("M17.78 20.49a4 4 0 0 0-1.14-2.67a3 3 0 0 0-1.97-.78a1 1 0 0 0-.63.28a3 3 0 0 0-.7 2.87c.54 1.84 2 2.86 3.8 3.74a8 8 0 0 0 .64-3.44");
}

.hp_ij2ozl {
  stop-color: var(--svg-color--red, red);
  stop-opacity: 0.65;
}

.jjqe4abjr {
  fill-rule: nonzero;
  d: path("M17.8 4.37a4 4 0 0 0-2.03 2.07a3 3 0 0 0 .04 2.13a1 1 0 0 0 .5.48a3 3 0 0 0 2.9-.45c1.49-1.2 1.87-2.95 1.99-4.96a8 8 0 0 0-3.4.73");
}

.jq4vm0beo {
  fill-rule: nonzero;
  d: path("M2.96 14.3a3.8 3.8 0 0 0 2.88-.03a3 3 0 0 0 1.48-1.53a1 1 0 0 0-.02-.69a3 3 0 0 0-2.37-1.75c-1.9-.2-3.4.77-4.9 2.1a8 8 0 0 0 2.93 1.9");
}

.kuf42lb8e {
  fill-rule: evenodd;
  stroke-linejoin: round;
  stroke-miterlimit: 2;
}

.l4_jim8lu {
  fill-rule: nonzero;
  d: path("M20.45 7.05c-1 .02-1.95.43-2.65 1.14a3 3 0 0 0-.78 1.98a1 1 0 0 0 .28.63a3 3 0 0 0 2.86.7c1.83-.53 2.84-2 3.72-3.82a8 8 0 0 0-3.43-.63");
}

.mc_tigz6s {
  fill-rule: nonzero;
  d: path("M7.05 20.48a4 4 0 0 0 2.02-2.08a3 3 0 0 0-.03-2.13a1 1 0 0 0-.5-.48a3 3 0 0 0-2.91.45c-1.5 1.2-1.86 2.95-1.99 4.97a8 8 0 0 0 3.41-.73");
}

.mj_y3gbmd {
  stop-color: var(--svg-color--fffc00, #fffc00);
  stop-opacity: 0.65;
}

.mtxvr-b8p {
  fill-rule: nonzero;
  d: path("M4.4 7.03a4 4 0 0 0 2.07 2.03c.69.25 1.44.23 2.12-.04a1 1 0 0 0 .47-.5a3 3 0 0 0-.44-2.92c-1.2-1.5-2.94-1.87-4.94-2a8 8 0 0 0 .72 3.43");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ph3a1xqzu {
  fill-rule: nonzero;
  d: path("M7.07 4.36A4 4 0 0 0 8.2 7.02a3 3 0 0 0 1.97.8a1 1 0 0 0 .63-.29a3 3 0 0 0 .7-2.88c-.53-1.84-2-2.85-3.8-3.74a8 8 0 0 0-.63 3.45");
}

.qopqimawm {
  fill-rule: nonzero;
  d: path("M14.3 21.93a4 4 0 0 0-.04-2.9a3 3 0 0 0-1.52-1.48a1 1 0 0 0-.68.01a3 3 0 0 0-1.75 2.4c-.2 1.9.76 3.4 2.1 4.91a8 8 0 0 0 1.89-2.94");
}

.s6mx99bkm {
  fill-rule: nonzero;
  d: path("M2.96 10.52a3.8 3.8 0 0 0 2.68 1.08a3 3 0 0 0 1.95-.84a1 1 0 0 0 .24-.65a3 3 0 0 0-1.52-2.53c-1.68-.92-3.43-.6-5.33.06a8 8 0 0 0 1.98 2.88");
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.uf-sk8bni {
  stop-color: var(--svg-color--0a00b2, #0a00b2);
  stop-opacity: 0.65;
}

.ww-9xib2f {
  fill-rule: nonzero;
  d: path("M21.89 10.54a3.8 3.8 0 0 0-2.89.04a3 3 0 0 0-1.48 1.53a1 1 0 0 0 .02.69a3 3 0 0 0 2.38 1.75c1.9.2 3.39-.77 4.9-2.1a8 8 0 0 0-2.93-1.9");
}

.x7o5od37e {
  fill-rule: nonzero;
  d: path("M20.44 17.82a4 4 0 0 0-2.06-2.03a3 3 0 0 0-2.13.03a1 1 0 0 0-.47.5a3 3 0 0 0 .45 2.93c1.2 1.5 2.94 1.87 4.94 2a8 8 0 0 0-.73-3.43");
}

.xgczyp_hi {
  fill-rule: nonzero;
  d: path("M14.31 2.92a4 4 0 0 0-1.07 2.69c.03.73.33 1.43.84 1.96a1 1 0 0 0 .64.25a3 3 0 0 0 2.52-1.54c.92-1.68.6-3.44-.06-5.35a8 8 0 0 0-2.87 1.99");
}

.xhadmca3t {
  fill-rule: nonzero;
  d: path("M10.53 21.93a4 4 0 0 0 1.07-2.7a3 3 0 0 0-.84-1.95a1 1 0 0 0-.64-.25a3 3 0 0 0-2.52 1.54c-.91 1.68-.6 3.44.06 5.35a8 8 0 0 0 2.87-1.99");
}

.xlqmvjb1q {
  fill-rule: nonzero;
  d: path("M21.89 14.32a3.8 3.8 0 0 0-2.68-1.07a3 3 0 0 0-1.95.84a1 1 0 0 0-.25.65a3 3 0 0 0 1.53 2.53c1.67.92 3.43.6 5.32-.06a8 8 0 0 0-1.97-2.89");
}
</style><path class="tpo-93bpo"/><path class="of_frvb8m"/><g clip-rule="evenodd" transform="translate(-1.16 -.05)" class="kuf42lb8e"><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="ph3a1xqzu"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="mtxvr-b8p"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="s6mx99bkm"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="jq4vm0beo"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="ej_4zoutg"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="mc_tigz6s"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="xhadmca3t"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="qopqimawm"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="hh8auwbjn"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="x7o5od37e"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="xlqmvjb1q"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="ww-9xib2f"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="l4_jim8lu"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="jjqe4abjr"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="xgczyp_hi"/><path fill="url(#SVGe9lhheno)" transform="translate(12.36 11.2)scale(.75162)" class="bkea-xdjw"/><defs><linearGradient id="SVGe9lhheno" x1="0" x2="1" y1="0" y2="0" gradientTransform="matrix(25 -25 25 25 0 25)" gradientUnits="userSpaceOnUse"><stop offset="0" class="uf-sk8bni"/><stop offset=".5" class="hp_ij2ozl"/><stop offset="1" class="mj_y3gbmd"/></linearGradient></defs></g>`,
		"fallback": "vscode-icons:folder-type-mediawiki-opened",
	});
}

export default Component;
