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

.i6x9j56lr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11v.126h-.981A4.022 4.022 0 0 0 14 15v6H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2");
}

.x95x8w_ap {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.126M8 9V7a4 4 0 0 1 8 0v2m2 6v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="i6x9j56lr"/><path class="x95x8w_ap"/></g>`,
		"fallback": "coolicons:lock-warning-corner-duotone",
	});
}

export default Component;
