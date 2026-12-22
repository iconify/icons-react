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
		"content": `<style>.drapp50fp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21c-3-2-7-6-7-11a7 7 0 0 1 14 0c0 5-4 9-7 11m-3-8v-2l3.293-3.293a1 1 0 0 1 1.414 0l.586.586a1 1 0 0 1 0 1.414L11 13z");
}

.ft5dv1b6b {
  fill: none;
}

.v_xeet77x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 5-4 9-7 11");
}
</style><g class="ft5dv1b6b"><path class="v_xeet77x"/><path class="drapp50fp"/></g>`,
		"fallback": "coolicons:map-pin-edit-duotone-round",
	});
}

export default Component;
