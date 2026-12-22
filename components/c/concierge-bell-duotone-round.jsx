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

.rrmoxoo3d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 16a8 8 0 1 1 16 0M3 18a2 2 0 0 1 2-2h14a2 2 0 1 1 0 4H5a2 2 0 0 1-2-2m9-10V4m-2 0h4M3 7a10.8 10.8 0 0 1 3-3m12 0a10.8 10.8 0 0 1 3 3");
}

.v9gbbvg-a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 16a8 8 0 0 1 16 0h-1a2 2 0 1 1 0 4H5a2 2 0 1 1 0-4Z");
}
</style><g class="ft5dv1b6b"><path class="v9gbbvg-a"/><path class="rrmoxoo3d"/></g>`,
		"fallback": "coolicons:concierge-bell-duotone-round",
	});
}

export default Component;
