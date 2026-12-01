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
		"content": `<style>.b4ljwjhzf {
  d: path("m7.5 22.7l9.26-9.25l1.79 1.8l-9.26 9.25Z");
}

.efvvmdqgo {
  fill: var(--svg-color--91b0f2, #91b0f2);
}

.f696cwbfg {
  fill: var(--svg-color--2560e0, #2560e0);
  d: path("M6.7 18.95a1.2 1.2 0 0 1-.15-1.53l9.94-14.89a2.4 2.4 0 0 1 2.02-1.07h10.82a1.2 1.2 0 0 1 1.22 1.2V13.5a2.4 2.4 0 0 1-1.08 2.02l-14.9 9.94a1.2 1.2 0 0 1-1.52-.15Z");
}

.h5ibxcxqa {
  fill: var(--svg-color--062aa9, #062aa9);
  d: path("m6 18.25l11.21-16.8h13.34V14.8L13.75 26Z");
}

.htza9qbjy {
  fill: var(--svg-color--729af2, #729af2);
}

.iv-cnqbqi {
  fill: var(--svg-color--4c80f0, #4c80f0);
  d: path("m10.77 23.02l-1.79-1.8l7.78-7.77l1.79 1.8Z");
}

.n1mjunbsu {
  fill: var(--svg-color--fff, #fff);
}

.qmyh28lrk {
  fill: var(--svg-color--0f46bd, #0f46bd);
  d: path("M1.46 9.94v6.67l4.24 4.36l1.82-1.94l5.45 5.46l-1.82 1.81l4.24 4.24h6.67a1.2 1.2 0 0 0 1.21-1.21v-9.7l-10.9-10.9h-9.7a1.2 1.2 0 0 0-1.21 1.2");
}

.rwm5_vbyl {
  fill: var(--svg-color--99b2d9, #99b2d9);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.s-xgkcydk {
  d: path("m5.7 20.97l1.46-1.56l1.82 1.82L7.5 22.7l1.8 1.79l1.47-1.48l1.83 1.83l-1.45 1.45l4.24 4.24h6.67a1.2 1.2 0 0 0 1.21-1.21v-9.7l6.2-4.13a2.4 2.4 0 0 0 1.07-2.01V2.67a1.2 1.2 0 0 0-1.2-1.22H18.5a2.4 2.4 0 0 0-2.02 1.08l-4.13 6.2h-9.7a1.2 1.2 0 0 0-1.2 1.21v6.67Zm-2.06 2.3H1.46v7.28h7.27v-2.19h-5.1Z");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.szuvk9bbn {
  fill: var(--svg-color--99b2d9, #99b2d9);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.xsxizabsn {
  fill: var(--svg-color--91b0f2, #91b0f2);
  d: path("M1.46 23.27h2.18v5.1h5.09v2.18H1.46Z");
}

.yw1-9ubuw {
  d: path("M23.27 12.36a3.64 3.64 0 1 0-3.63-3.63a3.64 3.64 0 0 0 3.63 3.63");
}

.z_4m6ybwr {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.2;
}

.zcmc_fbkz {
  fill: var(--svg-color--0a44c2, #0a44c2);
}
</style><path class="szuvk9bbn"/><path class="rwm5_vbyl"/><g transform="translate(-1.1 -1.1)"><linearGradient id="SVGZIm7rcDi" x2="0" y1="1.49" y2="30.58" gradientUnits="userSpaceOnUse"><stop class="z_4m6ybwr"/><stop offset="1" class="stui2mbih"/></linearGradient><mask id="SVGOgt73ctA" width="29.09" height="29.09" x="1.46" y="1.46" maskUnits="userSpaceOnUse" class="n1mjunbsu"><path id="SVGiaIvlDah" class="s-xgkcydk"/></mask><g mask="url(#SVGOgt73ctA)" transform="translate(8.95 8.95)scale(.72188)"><path class="xsxizabsn"/><path class="qmyh28lrk"/><path class="h5ibxcxqa"/><path class="f696cwbfg"/><g class="zcmc_fbkz"><path id="SVGM2yjcbKg" class="b4ljwjhzf"/><path id="SVGpRRG5bWB" class="yw1-9ubuw"/></g><use href="#SVGM2yjcbKg" class="htza9qbjy"/><path class="iv-cnqbqi"/><use href="#SVGpRRG5bWB" class="efvvmdqgo"/><use fill="url(#SVGZIm7rcDi)" href="#SVGiaIvlDah"/></g></g>`,
		"fallback": "vscode-icons:folder-type-azurepipelines-opened",
	});
}

export default Component;
