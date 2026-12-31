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
		"content": `<style>.dwv3i-bnj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.888 14.134A3 3 0 0 1 18 20H6a3 3 0 0 1-.888-5.866L12 12Z");
}

.ft5dv1b6b {
  fill: none;
}

.j0j3m6sxk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 12l6.888 2.134A3 3 0 0 1 18 20H6a3 3 0 0 1-.888-5.866ZM9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}
</style><g class="ft5dv1b6b"><path class="dwv3i-bnj"/><path class="j0j3m6sxk"/></g>`,
		"fallback": "coolicons:hanger-duotone-round",
	});
}

export default Component;
