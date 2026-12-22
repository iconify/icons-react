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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.icxof2brt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h18M4 13v7h16v-7M8 13v7m4-7v7m4-7v7M6 9q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3");
}

.pozfwzi9k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 13h16v7H4Z");
}
</style><g class="ft5dv1b6b"><path class="pozfwzi9k"/><path class="icxof2brt"/></g>`,
		"fallback": "coolicons:hot-tub-duotone-sharp",
	});
}

export default Component;
