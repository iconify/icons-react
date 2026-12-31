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
		"content": `<style>.aih0pgndx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v2l-1 .015l-3.698 1.225a5.9 5.9 0 0 0-2.67 1.638a5.9 5.9 0 0 0-1.486 2.775a1 1 0 0 1-.17.369A4.97 4.97 0 0 0 11 18v1H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2");
}

.ft5dv1b6b {
  fill: none;
}

.gw52e5bsk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2M3 9h18M7 15h4m4 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="aih0pgndx"/><path class="gw52e5bsk"/></g>`,
		"fallback": "coolicons:credit-card-lock-corner-duotone",
	});
}

export default Component;
