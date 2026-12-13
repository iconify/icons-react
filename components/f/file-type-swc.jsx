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
		"content": `<style>.b-lymm25v {
  stop-color: var(--svg-color--f4d837, #f4d837);
}

.k_p74_b2q {
  d: path("M3.42 19.75c.34 0 .9.03 1.21-.04q.46-.1.79-.42q.2-.21.34-.47c.26-.53.23-1.17-.1-1.66c-.18-.27-.47-.52-.71-.75l-.96-.97c-.23-.22-.48-.44-.63-.72a1.68 1.68 0 0 1 1.13-2.44c.46-.09.94.02 1.32.29c.22.16.4.38.59.57l.85.84l3.87 3.87l1.07 1.06c.27.27.48.53.84.69c.87.4 1.86-.01 2.22-.89q.15-.34.13-.71l-.03-.25l-.02-.07l-.01-.05l.25-.05q.04.02.05.05l.15.15l.6.6l.63.63c.29.29.53.54.93.66a2 2 0 0 0 1.29-.08c.22-.12.45-.27.59-.49q.18-.26.29-.57c.13-.47.05-1-.24-1.4q-.2-.27-.46-.5l-.81-.81l-.31-.32a4 4 0 0 1-.64-.68a1.68 1.68 0 0 1 .74-2.43c.38-.17.78-.14 1.19-.14h2.65q0 .12-.04.24q-.02.03-.06.04l-.11.09q-.18.15-.31.33a1.7 1.7 0 0 0-.1 1.78q.18.3.45.54l.62.62l2.12 2.13l.94.93c.22.22.42.45.69.6a1.64 1.64 0 0 0 2.43-1.47m-13.68-.8l-.11-.17l-.01-.05l-.04-.02l-.02-.04c-.07-.09-.36-.36-.46-.46l-1-1l-3.29-3.29m12.2 0h1.16");
}

.nkysscc1f {
  stop-color: var(--svg-color--ffa588, #ffa588);
}

.oekxvhbqn {
  stop-color: var(--svg-color--fcb371, #fcb371);
}

.qrfwfsb1g {
  stroke: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--0-29px, 0.29px);
}

.t_2lkqbxb {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.w_-f7wb5a {
  stroke-width: var(--svg-stroke-width--2-31px, 2.31px);
}

.zgq2xhhfn {
  stop-color: var(--svg-color--f1e425, #f1e425);
}
</style><defs><linearGradient id="SVG4229mc5i" x1="2" x2="30" gradientUnits="userSpaceOnUse"><stop class="nkysscc1f"/><stop offset=".27" class="oekxvhbqn"/><stop offset=".84" class="b-lymm25v"/><stop offset="1" class="zgq2xhhfn"/></linearGradient></defs><g class="t_2lkqbxb"><g stroke="url(#SVG4229mc5i)" class="w_-f7wb5a"><path id="SVGzGMnBdYU" class="k_p74_b2q"/></g><use href="#SVGzGMnBdYU" class="qrfwfsb1g"/></g>`,
		"fallback": "vscode-icons:file-type-swc",
	});
}

export default Component;
