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
		"content": `<style>.fhclqv_fm {
  stroke-opacity: 0.4;
  d: path("M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s001i8b9t {
  d: path("M12.466 10H6a3 3 0 1 1 0-6h12a3 3 0 0 1 1.716 5.461M9.537 20H6a3 3 0 1 1 0-6h3.537M7 7zm0 10z");
}
</style><g class="nrj6p8qat"><path class="fhclqv_fm"/><path class="s001i8b9t"/></g>`,
		"fallback": "coolicons:server-settings-corner-duocolor-round",
	});
}

export default Component;
