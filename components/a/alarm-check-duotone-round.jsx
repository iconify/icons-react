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
		"content": `<style>.e-xnkwbeb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 13a8 8 0 1 0 16 0a8 8 0 0 0-16 0M3 6l3-3m12 0l3 3M8 13l3 3l5-6");
}

.ft5dv1b6b {
  fill: none;
}

.gccdc_m5w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21a8 8 0 1 1 0-16a8 8 0 0 1 0 16");
}
</style><g class="ft5dv1b6b"><path class="gccdc_m5w"/><path class="e-xnkwbeb"/></g>`,
		"fallback": "coolicons:alarm-check-duotone-round",
	});
}

export default Component;
