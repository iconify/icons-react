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
		"content": `<style>.fearr1bwf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 19H5a2.003 2.003 0 0 1-2-2v-3a2.003 2.003 0 0 1 2-2h1a2.003 2.003 0 0 1 2 2v3Zm13-7a2.003 2.003 0 0 1 2 2v3a2.003 2.003 0 0 1-2 2h-1a2.003 2.003 0 0 1-2-2v-2Z");
}

.ft5dv1b6b {
  fill: none;
}

.td0-rdbrj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 12a7 7 0 0 1 12.425-4.425M6 19H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3m11-5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-2M3 22L22 3");
}
</style><g class="ft5dv1b6b"><path class="fearr1bwf"/><path class="td0-rdbrj"/></g>`,
		"fallback": "coolicons:headphones-off-duotone-round",
	});
}

export default Component;
