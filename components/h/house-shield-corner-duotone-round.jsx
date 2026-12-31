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

.tnf1_gbyw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10.8 20.916V21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.253 2.066l-.953.231a4.02 4.02 0 0 0-3.448.78a1 1 0 0 1-.437.203a4.9 4.9 0 0 0-2.2 1.026A4.98 4.98 0 0 0 11 16.98c-.01.754.089 1.505.294 2.231c.09.32.014.664-.201.918a1.2 1.2 0 0 0-.293.787M18 21c-1.741-.747-2.998-2.006-3-4a1 1 0 0 1 1-1c.782 0 1.467-.467 2-1c.533.533 1.218 1 2 1a1 1 0 0 1 1 1c-.002 1.994-1.259 3.253-3 4");
}

.z4pa2bbbi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.253 2.066M18 15q1 1 2 1a1 1 0 0 1 1 1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}
</style><g class="ft5dv1b6b"><path class="tnf1_gbyw"/><path class="z4pa2bbbi"/></g>`,
		"fallback": "coolicons:house-shield-corner-duotone-round",
	});
}

export default Component;
