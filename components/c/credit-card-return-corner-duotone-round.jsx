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

.kkf1_3btv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2M3 9h18M7 15h4m10 0v1a2 2 0 0 1-2 2h-5m3-3l-3 3l3 3");
}

.nrrq46b_d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v2h-4a4 4 0 0 0-2.832 1.168l-3 3A4 4 0 0 0 10 17.988v.03c-.001.331.039.661.12.982H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="nrrq46b_d"/><path class="kkf1_3btv"/></g>`,
		"fallback": "coolicons:credit-card-return-corner-duotone-round",
	});
}

export default Component;
