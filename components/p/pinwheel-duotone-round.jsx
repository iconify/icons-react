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

.hg8vfjcrt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4ZM3 12a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4Zm9 9a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4m0-9a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4m0-9v18");
}

.tm350_blh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 7v1a4 4 0 0 1-4 4h9a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v9a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4H3a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4V3a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="tm350_blh"/><path class="hg8vfjcrt"/></g>`,
		"fallback": "coolicons:pinwheel-duotone-round",
	});
}

export default Component;
