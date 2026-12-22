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

.h5xau4bvr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10 4l2 2h9v5.837h-.988a4.003 4.003 0 0 0-5.351 1.249a1 1 0 0 1-.598.419a4 4 0 0 0-2.394 1.67a4 4 0 0 0-.626 2.849c.047.297-.043.599-.243.823c-.199.222-.31.51-.31.808V20H3V4Zm8.9 13.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.sytmz0b8p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.49 20H3V4h7l2 2h9v5.837M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="ft5dv1b6b"><path class="h5xau4bvr"/><path class="sytmz0b8p"/></g>`,
		"fallback": "coolicons:folder-star-corner-duotone-sharp",
	});
}

export default Component;
