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
		"content": `<style>.b-2gz6toc {
  fill: var(--svg-color--dd7ab9, #dd7ab9);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ca0a6xo1j {
  fill: var(--svg-color--fff, #fff);
  d: path("M17.44 21.032h10.688v8.848H17.44z");
}

.dtxxvbbia {
  fill: var(--svg-color--489cd6, #489cd6);
  d: path("M29.4 20.131h-6.261a.45.45 0 0 0-.458.444v8.886a.45.45 0 0 0 .458.443H29.4a.45.45 0 0 0 .458-.443v-8.887a.45.45 0 0 0-.458-.443m-3.131 9.527a.343.343 0 1 1 .343-.343a.343.343 0 0 1-.341.342Zm3.047-.919h-6.093v-8.046h6.095Z");
}

.kodhsfwgn {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.826 20.434h6.795v9.223h-6.795z");
}

.ovxotubzc {
  fill: var(--svg-color--d488b9, #d488b9);
  d: path("M29.626 24.027h-2.667a.27.27 0 0 0-.274.266v5.325a.27.27 0 0 0 .274.266h2.667a.27.27 0 0 0 .274-.266v-5.325a.27.27 0 0 0-.274-.266m-1.642.123h.616v.091h-.617Zm.309 5.585a.206.206 0 1 1 .205-.206a.206.206 0 0 1-.206.207Zm1.333-.586H26.96v-4.736h2.665Z");
}

.qb5pozbrr {
  fill: var(--svg-color--fff, #fff);
  d: path("M26.811 24.069h2.946v5.735h-2.946z");
}

.rv1712b5u {
  fill: var(--svg-color--eec06e, #eec06e);
  d: path("M25.844 14.5H9.457a.55.55 0 0 0-.557.54v11.811a.55.55 0 0 0 .557.54h6.275v.834s.02.749-.476.9c-.1.032-.429.1-.429.1a.338.338 0 1 0 0 .676h5.667a.338.338 0 1 0 0-.676a3 3 0 0 1-.469-.107a.79.79 0 0 1-.421-.639c-.029-.274-.014-1.09-.014-1.09h6.255a.55.55 0 0 0 .557-.54V15.036a.55.55 0 0 0-.558-.536m-.292 10.34h-15.8v-9.489h15.8Z");
}

.uizr_ub5z {
  fill: var(--svg-color--fff, #fff);
  d: path("M9.354 14.971H25.93v11.101H9.354z");
}

.w3a1t2qxs {
  fill: var(--svg-color--f16d6f, #f16d6f);
  d: path("M28.391 27.82v-6.811a.35.35 0 0 0-.357-.346h-10.67a.35.35 0 0 0-.356.346v6.806l-1.364 1.54c0 .22.172.527.383.527h13.345c.212 0 .384-.307.384-.527Zm-4.956 1.88h-1.471c-.126 0-.227-.217-.227-.327v-.012h1.922v.012c.003.11-.099.327-.224.327m4.385-2.323H17.58v-6.126h10.24Z");
}

.yzoh2xbml {
  fill: var(--svg-color--dd7ab9, #dd7ab9);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="yzoh2xbml"/><path class="b-2gz6toc"/><path class="uizr_ub5z"/><path class="rv1712b5u"/><path class="ca0a6xo1j"/><path class="w3a1t2qxs"/><path class="kodhsfwgn"/><path class="dtxxvbbia"/><path class="qb5pozbrr"/><path class="ovxotubzc"/>`,
		"fallback": "vscode-icons:folder-type-client-opened",
	});
}

export default Component;
