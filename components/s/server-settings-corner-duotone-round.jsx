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
		"content": `<style>.eu23ilw1d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.466 10H6a3 3 0 1 1 0-6h12a3 3 0 0 1 1.716 5.461M9.537 20H6a3 3 0 1 1 0-6h3.537M7 7zm0 10zm7 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.ft5dv1b6b {
  fill: none;
}

.s-5u83bff {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.716 9.461l-.573-.82l-.054.037l-.055.034l-.056.033l-.057.031l-.058.029l.427.892l-.26-.15c-.679-.4-1.46-.59-2.247-.547h-4.312l-.005.015V10H6a3 3 0 1 1 0-6h12a3.001 3.001 0 0 1 1.716 5.461M9.531 19c-.001.337.041.673.125 1H6a3 3 0 1 1 0-6h3.657q-.05.195-.08.393l-.046 4.579Z");
}
</style><g class="ft5dv1b6b"><path class="s-5u83bff"/><path class="eu23ilw1d"/></g>`,
		"fallback": "coolicons:server-settings-corner-duotone-round",
	});
}

export default Component;
