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
		"content": `<style>.olmrn25ji {
  width: 4.05px;
  height: 2.14px;
  x: 8.74px;
  y: 25.02px;
  fill: var(--svg-color--efc800, #efc800);
  ry: 0.73px;
}

.qdpph6bux {
  fill: var(--svg-color--5c4d00, #5c4d00);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.qu28mabwx {
  width: 2.72px;
  height: 2.14px;
  x: 9.21px;
  y: 22.06px;
  fill: var(--svg-color--efc800, #efc800);
  ry: 0.73px;
}

.rgzzt7bmh {
  cx: 8.66px;
  cy: 16.12px;
  r: 3.2px;
  fill: none;
  stroke: var(--svg-color--efc800, #efc800);
  stroke-width: var(--svg-stroke-width--2-1px, 2.1px);
}

.t4apebbnh {
  width: 2.8px;
  height: 10.51px;
  x: 7.21px;
  y: 18.78px;
  fill: var(--svg-color--a68b00, #a68b00);
  ry: 1.59px;
}

.wt32ck3ys {
  fill: var(--svg-color--5c4d00, #5c4d00);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wt32ck3ys"/><path class="qdpph6bux"/><g transform="matrix(1.14465 -.78383 .7697 1.16566 -6.11 2.51)"><rect transform="rotate(-.5)skewY(-.17)" class="t4apebbnh"/><circle class="rgzzt7bmh"/><rect transform="rotate(1.19)scale(1 .99913)skewX(2.4)" class="olmrn25ji"/><rect transform="rotate(-.3)scale(.99953 1)skewY(1.76)" class="qu28mabwx"/></g>`,
		"fallback": "vscode-icons:folder-type-auth-opened",
	});
}

export default Component;
