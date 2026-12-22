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

.t6kwyt6jr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 5a2 2 0 0 1 2 2v2.017l-1 .005l-3.237 1.167a4 4 0 0 0-1.595.979l-4 4A4 4 0 0 0 10 18v1H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-5 13l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.vxexhsbie {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.017M3 9h18M7 15h4m3 6v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="t6kwyt6jr"/><path class="vxexhsbie"/></g>`,
		"fallback": "coolicons:credit-card-edit-corner-duotone",
	});
}

export default Component;
