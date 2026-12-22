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
		"content": `<style>.a2wl1fkay {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v4.017M3 9h18M7 15h4m3 6v-3l4-4l3 3l-4 4Z");
}

.ft5dv1b6b {
  fill: none;
}

.jic02bbkh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 5v4.017l-1 .005l-3.237 1.167a4 4 0 0 0-1.595.979l-4 4A4 4 0 0 0 10 18v1H3V5Zm-7 13l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="jic02bbkh"/><path class="a2wl1fkay"/></g>`,
		"fallback": "coolicons:credit-card-edit-corner-duotone-sharp",
	});
}

export default Component;
