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

.ld_i7sb8a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-9.872 8.978A4 4 0 0 0 11 16v4H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6.128Z");
}

.n18vsbc3d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-1 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6.128M7 7zm0 10zm14 3a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}
</style><g class="ft5dv1b6b"><path class="ld_i7sb8a"/><path class="n18vsbc3d"/></g>`,
		"fallback": "coolicons:server-sync-corner-duotone",
	});
}

export default Component;
