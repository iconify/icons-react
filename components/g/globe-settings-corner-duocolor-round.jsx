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

.jl-iq8b5f {
  d: path("M20.706 9.71A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 6.285 8.583M12 3c-2.21 0-4 4.03-4 9c0 1.696.208 3.283.571 4.637M12 3c1.765 0 3.262 2.571 3.794 6.138M3 12h7.073");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fhclqv_fm"/><path class="jl-iq8b5f"/></g>`,
		"fallback": "coolicons:globe-settings-corner-duocolor-round",
	});
}

export default Component;
