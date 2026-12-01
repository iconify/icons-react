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
		"content": `<style>.a2gzbfbcc {
  stop-opacity: 0.2;
}

.bxy5fklnl {
  fill: var(--svg-color--0078d4, #0078d4);
  d: path("M25.15 23.25h-9.4a.44.44 0 0 0-.3.76l6.04 5.63a1 1 0 0 0 .65.26h5.32Z");
}

.cgsjt7bwx {
  d: path("M24.77 12.77a.94.94 0 0 0-.9-.65h-6.6a.94.94 0 0 1 .9.65l5.73 16.98A.94.94 0 0 1 23 31h6.6a.94.94 0 0 0 .9-1.25Z");
}

.d-65yjdth {
  d: path("M17.2 12.13a.94.94 0 0 0-.9.65l-5.72 16.96a.94.94 0 0 0 .89 1.26h4.73a1 1 0 0 0 .78-.66l1.14-3.36l4.07 3.8a1 1 0 0 0 .61.22h5.3l-2.33-6.65H19l4.15-12.23Z");
}

.k05n1gbkm {
  stop-opacity: 0;
}

.l3_3-ephw {
  stop-color: var(--svg-color--3ccbf4, #3ccbf4);
}

.lbja4bbma {
  d: path("M17.2 12.13h5.93l-6.16 18.23a.95.95 0 0 1-.9.64h-4.6a.94.94 0 0 1-.9-1.25l5.73-16.98a.95.95 0 0 1 .9-.64");
}

.ms0tavq2o {
  stop-color: var(--svg-color--2892df, #2892df);
}

.p_qts-b_r {
  stop-opacity: 0.3;
}

.qvbnq3siz {
  fill: var(--svg-color--7db4d3, #7db4d3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.sezoddb5r {
  stop-color: var(--svg-color--114a8b, #114a8b);
}

.te6563h5y {
  stop-color: var(--svg-color--0669bc, #0669bc);
}

.tipw_dbaw {
  stop-opacity: 0.1;
}

.ws0rd4b2v {
  stop-opacity: 0.05;
}

.wxene7n8h {
  fill: var(--svg-color--7db4d3, #7db4d3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><linearGradient id="SVG3b5zOb1D" x1="-231.44" x2="-231.46" y1="265.98" y2="265.9" gradientTransform="matrix(161.096 0 0 -241.217 37302.35 64171.91)" gradientUnits="userSpaceOnUse"><stop offset="0" class="sezoddb5r"/><stop offset="1" class="te6563h5y"/></linearGradient><linearGradient id="SVGhMA3qcUc" x1="-231.87" x2="-231.88" y1="265.94" y2="265.94" gradientTransform="matrix(224.69 0 0 -241.214 52119.72 64171.2)" gradientUnits="userSpaceOnUse"><stop offset="0" class="p_qts-b_r"/><stop offset=".07" class="a2gzbfbcc"/><stop offset=".32" class="tipw_dbaw"/><stop offset=".62" class="ws0rd4b2v"/><stop offset="1" class="k05n1gbkm"/></linearGradient><linearGradient id="SVG5ZhCKdWx" x1="-232" x2="-231.98" y1="265.98" y2="265.91" gradientTransform="matrix(169.755 0 0 -241.217 39406.13 64171.91)" gradientUnits="userSpaceOnUse"><stop offset="0" class="l3_3-ephw"/><stop offset="1" class="ms0tavq2o"/></linearGradient></defs><path class="qvbnq3siz"/><path class="wxene7n8h"/><path fill="url(#SVG3b5zOb1D)" transform="translate(-.66 -1.1)" class="lbja4bbma"/><path class="bxy5fklnl"/><path fill="url(#SVGhMA3qcUc)" transform="translate(-.66 -1.1)" class="d-65yjdth"/><path fill="url(#SVG5ZhCKdWx)" transform="translate(-.66 -1.1)" class="cgsjt7bwx"/>`,
		"fallback": "vscode-icons:folder-type-azure-opened",
	});
}

export default Component;
