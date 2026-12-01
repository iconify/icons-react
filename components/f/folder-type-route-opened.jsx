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
		"content": `<style>.a_n5-gnhm {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jo1pub0gm {
  fill: var(--svg-color--474756, #474756);
  d: path("m13.09 18l-.64-.02l.51 3.3a5 5 0 0 1 2.1-.47l.67.04l-.52-3.3a5 5 0 0 1-2.12.44m7.81 3.07l-2.32 1.22a5 5 0 0 1 1.3 2.47l2.34-1.23a5 5 0 0 1-1.32-2.46m1.36-4.46l-4.38-2.42a5 5 0 0 1-1.36 2.45l4.4 2.43a5 5 0 0 1 1.34-2.46");
}

.qqsgq4w4m {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.thvlb8bme {
  fill: var(--svg-color--1c91e8, #1c91e8);
  d: path("M25.7 24.28a4.2 4.2 0 1 1 4.2-4.2a4.2 4.2 0 0 1-4.2 4.2m0-6a1.8 1.8 0 1 0 1.8 1.8a1.8 1.8 0 0 0-1.8-1.8");
}

.uj6k87xrq {
  fill: var(--svg-color--40e81c, #40e81c);
  d: path("M13.1 17.33a4.2 4.2 0 1 1 4.2-4.2a4.2 4.2 0 0 1-4.2 4.2m0-6a1.8 1.8 0 1 0 1.8 1.8a1.8 1.8 0 0 0-1.8-1.8");
}

.ysrgt_88z {
  fill: var(--svg-color--eada1b, #eada1b);
  d: path("M15.09 29.9a4.2 4.2 0 1 1 4.2-4.2a4.2 4.2 0 0 1-4.2 4.2m0-6a1.8 1.8 0 1 0 1.8 1.8a1.8 1.8 0 0 0-1.8-1.8");
}
</style><path class="qqsgq4w4m"/><path class="a_n5-gnhm"/><path class="uj6k87xrq"/><path class="thvlb8bme"/><path class="ysrgt_88z"/><path class="jo1pub0gm"/>`,
		"fallback": "vscode-icons:folder-type-route-opened",
	});
}

export default Component;
