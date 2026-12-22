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
		"content": `<style>.canob5mxf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 13h5l2 2h4l2-2h5v8H3Z");
}

.ft5dv1b6b {
  fill: none;
}

.w3wchgbem {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h5l2 2h4l2-2h5v8H3zm2-6l-2 6m16-6l2 6M9 8l3 3l3-3m-3 3V3");
}
</style><g class="ft5dv1b6b"><path class="canob5mxf"/><path class="w3wchgbem"/></g>`,
		"fallback": "coolicons:inbox-download-duotone-sharp",
	});
}

export default Component;
