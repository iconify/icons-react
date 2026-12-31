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

.skbq-obob {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 13l4.414-4.414A2 2 0 0 1 17.828 8H19a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1h-.172a2 2 0 0 0-1.414.586l-7.828 7.828A2 2 0 0 1 9.172 21H5a2 2 0 1 1 0-4h2.172a2 2 0 0 0 1.414-.586zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5v3");
}

.x_icah_3s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 5 5m7 8l4.414-4.414A2 2 0 0 1 17.828 8H19a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1h-.172a2 2 0 0 0-1.414.586l-7.828 7.828A2 2 0 0 1 9.172 21H5a2 2 0 1 1 0-4h2.172a2 2 0 0 0 1.414-.586Z");
}
</style><g class="ft5dv1b6b"><path class="x_icah_3s"/><path class="skbq-obob"/></g>`,
		"fallback": "coolicons:escalator-duotone-round",
	});
}

export default Component;
