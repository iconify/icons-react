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

.vxp8rbc-g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.466 10H3V4h18v6M9.537 20H3v-6h6.537M7 7zm0 10zm7 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.wfp5ieb6f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9h-8.529l-.005.015V10H3V4h18ZM9.531 19c-.001.337.041.673.125 1H3v-6h6.657q-.05.195-.08.393l-.046 4.579Z");
}
</style><g class="ft5dv1b6b"><path class="wfp5ieb6f"/><path class="vxp8rbc-g"/></g>`,
		"fallback": "coolicons:server-settings-corner-duotone-sharp",
	});
}

export default Component;
