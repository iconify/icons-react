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

.qox1occgz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-9 14H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7.128v.975A4 4 0 0 0 12 16.019Z");
}

.y0p4-jkna {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="qox1occgz"/><path class="y0p4-jkna"/></g>`,
		"fallback": "coolicons:server-close-corner-duotone",
	});
}

export default Component;
