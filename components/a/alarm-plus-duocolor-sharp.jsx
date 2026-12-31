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
		"content": `<style>.hduj_mb4d {
  d: path("M4 13a8 8 0 1 0 16 0a8 8 0 0 0-16 0M3 6l3-3m12 0l3 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w73q5yb8u {
  stroke-opacity: 0.4;
  d: path("M8 13h8m-4-4v8");
}
</style><g class="nrj6p8qat"><path class="w73q5yb8u"/><path class="hduj_mb4d"/></g>`,
		"fallback": "coolicons:alarm-plus-duocolor-sharp",
	});
}

export default Component;
