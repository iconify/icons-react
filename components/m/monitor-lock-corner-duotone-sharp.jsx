import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bf-073bfm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H4V4h16v6.083M6 20h3m6-3h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.ft5dv1b6b {
  fill: none;
}

.uha10--zw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 10.083h-.965a6 6 0 0 0-6.628 3.727a1 1 0 0 1-.227.345A4 4 0 0 0 11 17H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="uha10--zw"/><path class="bf-073bfm"/></g>`,
		"fallback": "coolicons:monitor-lock-corner-duotone-sharp",
	});
}

export default Component;
