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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pvpqst_gd {
  stroke-opacity: 0.4;
  d: path("M14 8a2 2 0 0 1 2 2m-6 6a2 2 0 0 1-2-2");
}

.q7-g6r--g {
  d: path("M3 5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm11 11a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2Z");
}
</style><g class="nrj6p8qat"><path class="pvpqst_gd"/><path class="q7-g6r--g"/></g>`,
		"fallback": "coolicons:send-to-back-duocolor-round",
	});
}

export default Component;
