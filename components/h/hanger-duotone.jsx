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

.g5rrxobyb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 12l7.941 4.235A2 2 0 0 1 19 20H5a2 2 0 0 1-.941-3.765ZM9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}

.q1bzwnb1x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.941 16.235A2 2 0 0 1 19 20H5a2 2 0 0 1-.941-3.765L12 12Z");
}
</style><g class="ft5dv1b6b"><path class="q1bzwnb1x"/><path class="g5rrxobyb"/></g>`,
		"fallback": "coolicons:hanger-duotone",
	});
}

export default Component;
