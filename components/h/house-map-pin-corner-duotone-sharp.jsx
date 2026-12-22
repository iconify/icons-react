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

.py0j56bgk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 8.257L17.355 9a7.01 7.01 0 0 0-6.787 4.224c-.947 2.219-.635 4.666.415 6.786V21H4V10l8-7ZM17 21c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}

.vt3t61umo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.983 21H4V10l8-7l6 5.257M17 21c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="py0j56bgk"/><path class="vt3t61umo"/></g>`,
		"fallback": "coolicons:house-map-pin-corner-duotone-sharp",
	});
}

export default Component;
