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

.na-qsebui {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H4V10l8-7l7.598 6.649M18 15v3m0 3h.01");
}

.vgo5e8ljz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.94 10.401l-1.777.672a1 1 0 0 1-.116.036A4 4 0 0 0 14 15v6H4V10l8-7l7.598 6.648Z");
}
</style><g class="ft5dv1b6b"><path class="vgo5e8ljz"/><path class="na-qsebui"/></g>`,
		"fallback": "coolicons:house-warning-corner-duotone-sharp",
	});
}

export default Component;
