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
		"content": `<style>.p0_3hcbhb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.72 20.866A2 2 0 0 1 13 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8c.799 0 1.489.468 1.809 1.146M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m9 12v3m0 3h.01");
}
</style><path class="p0_3hcbhb"/>`,
		"fallback": "coolicons:agent-warning-corner",
	});
}

export default Component;
