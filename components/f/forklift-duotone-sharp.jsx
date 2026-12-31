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
		"content": `<style>.ahwpv2_yi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 18v-7h11v7m-7 0h3m-4-7V4h4l4 7M3 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m7 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8-14v16h3m-7-9h4");
}

.ar_fmrttl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 11h3V4h4l4 7v7a2 2 0 1 0-4 0H7a2 2 0 1 0-4 0Zm0 7h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0m7 0h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="ar_fmrttl"/><path class="ahwpv2_yi"/></g>`,
		"fallback": "coolicons:forklift-duotone-sharp",
	});
}

export default Component;
