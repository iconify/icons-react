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
		"content": `<style>.cvmfzqgkb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2c0 .672-.331 1.295-.892 1.665l-.555-.832l-.037.024l-.039.022l-.039.021l-.04.018l-.042.017l-.042.015l.311.94l-.595-.343c-.679-.4-1.46-.59-2.247-.547h-4.312l-.005.015V10H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9.531 19c-.001.337.041.673.125 1H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4.657q-.05.195-.08.393l-.046 4.579Z");
}

.ft5dv1b6b {
  fill: none;
}

.g7lapuhyt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.466 10H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2c0 .695-.354 1.307-.892 1.665M9.537 20H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4.537M7 7zm0 10zm7 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}
</style><g class="ft5dv1b6b"><path class="cvmfzqgkb"/><path class="g7lapuhyt"/></g>`,
		"fallback": "coolicons:server-settings-corner-duotone",
	});
}

export default Component;
