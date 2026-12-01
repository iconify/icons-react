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
		"content": `<style>.dyvy3cm6k {
  fill: var(--svg-color--d82c20, #d82c20);
  d: path("M30.18 17.7c-1.12.58-6.93 2.97-8.17 3.62a2.8 2.8 0 0 1-2.9.17c-.97-.47-7.15-2.97-8.26-3.5s-1.14-.9-.04-1.32s7.23-2.84 8.53-3.3a3.3 3.3 0 0 1 2.86-.08c1.1.4 6.87 2.7 7.96 3.1s1.14.73.02 1.31");
}

.feegllb0w {
  fill: var(--svg-color--fff, #fff);
  d: path("m23.25 15.66l-1.82.19l-.4.98l-.66-1.1l-2.1-.18l1.56-.57l-.47-.87l1.47.58l1.39-.45l-.38.9zm-2.33 4.76L17.52 19l4.87-.75z");
}

.k-cwe2iiv {
  fill: var(--svg-color--a41e11, #a41e11);
  d: path("M30.18 26.88c-1.12.58-6.93 2.97-8.17 3.61a2.8 2.8 0 0 1-2.9.18c-.97-.47-7.15-2.97-8.26-3.5q-.85-.4-.85-.7v-2.12s8.04-1.75 9.34-2.22a3.3 3.3 0 0 1 2.85-.08c1.1.4 7.72 1.6 8.8 2v2.1q.02.29-.82.73Z");
}

.kf6lb5cne {
  fill: var(--svg-color--d82c20, #d82c20);
  d: path("M30.18 24.76c-1.12.58-6.93 2.97-8.17 3.61a2.8 2.8 0 0 1-2.9.17c-.97-.46-7.15-2.96-8.26-3.5s-1.14-.9-.04-1.32s7.23-2.84 8.53-3.3a3.3 3.3 0 0 1 2.86-.08c1.1.4 6.88 2.7 7.97 3.1s1.13.73.01 1.31Z");
}

.kg_0zpb1m {
  fill: var(--svg-color--db847b, #db847b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.kma1xmb_q {
  fill: var(--svg-color--a41e11, #a41e11);
  d: path("M30.18 19.83c-1.12.58-6.93 2.97-8.17 3.61a2.8 2.8 0 0 1-2.9.17c-.97-.46-7.15-2.96-8.26-3.49q-.85-.4-.85-.7V17.3s8.04-1.75 9.34-2.22A3.3 3.3 0 0 1 22.2 15c1.1.4 7.71 1.6 8.8 2v2.1q.02.28-.82.73");
}

.kp4bxb8uf {
  fill: var(--svg-color--ad2115, #ad2115);
  d: path("m22.22 17.19l3.18-1.26v2.27l-.3.13z");
}

.m8kp02j6e {
  fill: var(--svg-color--db847b, #db847b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.qtkr8hb3k {
  cx: 16.21px;
  cy: 17.21px;
  fill: var(--svg-color--fff, #fff);
  rx: 2.6px;
  ry: 1.01px;
}

.qx5fc_b_m {
  fill: var(--svg-color--a41e11, #a41e11);
  d: path("M30.18 23.42c-1.12.58-6.93 2.97-8.17 3.61a2.8 2.8 0 0 1-2.9.17c-.97-.46-7.15-2.96-8.26-3.49q-.85-.4-.85-.7V20.9s8.04-1.76 9.34-2.22a3.3 3.3 0 0 1 2.85-.08c1.1.4 7.72 1.6 8.8 2v2.1c0 .19-.24.43-.81.73");
}

.qz_72pb7l {
  fill: var(--svg-color--7a0c00, #7a0c00);
  d: path("m25.4 15.93l2.88 1.14l-2.88 1.13z");
}

.wpzhg0b2m {
  fill: var(--svg-color--d82c20, #d82c20);
  d: path("M30.18 21.3c-1.12.58-6.93 2.97-8.17 3.61a2.8 2.8 0 0 1-2.9.17c-.97-.46-7.15-2.96-8.26-3.5s-1.14-.9-.04-1.32s7.23-2.84 8.53-3.3a3.3 3.3 0 0 1 2.86-.08c1.1.4 6.87 2.7 7.96 3.1s1.14.73.02 1.32");
}
</style><path class="m8kp02j6e"/><path class="kg_0zpb1m"/><g transform="translate(-1.1 -1.1)"><path class="k-cwe2iiv"/><path class="kf6lb5cne"/><path class="qx5fc_b_m"/><path class="wpzhg0b2m"/><path class="kma1xmb_q"/><path class="dyvy3cm6k"/><path class="feegllb0w"/><ellipse class="qtkr8hb3k"/><path class="qz_72pb7l"/><path class="kp4bxb8uf"/></g>`,
		"fallback": "vscode-icons:folder-type-redis-opened",
	});
}

export default Component;
