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
		"content": `<style>.asxx95juu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.252 2.063M18 15v3m0 3h.01");
}

.ft5dv1b6b {
  fill: none;
}

.q_xqa-_ej {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 17v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.252 2.063l-.961.234A4.026 4.026 0 0 0 14 15v6H8a4 4 0 0 1-4-4");
}
</style><g class="ft5dv1b6b"><path class="q_xqa-_ej"/><path class="asxx95juu"/></g>`,
		"fallback": "coolicons:house-warning-corner-duotone-round",
	});
}

export default Component;
