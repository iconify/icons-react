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
		"content": `<style>.do7lpnbwn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-1 16H6a3 3 0 1 1 0-6h5.128M7 7zm0 10zm14 3a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}

.ft5dv1b6b {
  fill: none;
}

.pomo0ibwi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 10H6a3 3 0 1 1 0-6h12a3 3 0 1 1 0 6m-6.872 4.978A4 4 0 0 0 11 16v4H6a3 3 0 1 1 0-6h5.128Z");
}
</style><g class="ft5dv1b6b"><path class="pomo0ibwi"/><path class="do7lpnbwn"/></g>`,
		"fallback": "coolicons:server-sync-corner-duotone-round",
	});
}

export default Component;
