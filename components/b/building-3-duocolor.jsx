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
		"content": `<style>.dahw-9bco {
  d: path("M3 20h18M5 20v-6.039a2 2 0 0 1 .75-1.561l3-2.4a2 2 0 0 1 2.5 0l3 2.4a2 2 0 0 1 .75 1.56V20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rak765h2s {
  stroke-opacity: 0.4;
  d: path("M7 11.4V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14");
}
</style><g class="nrj6p8qat"><path class="rak765h2s"/><path class="dahw-9bco"/></g>`,
		"fallback": "coolicons:building-3-duocolor",
	});
}

export default Component;
