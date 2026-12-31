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
		"content": `<style>.isvinobou {
  d: path("M4 17v-2a8 8 0 1 1 16 0v2Zm6-12a2 2 0 1 0 4 0a2 2 0 0 0-4 0m3 6a4.12 4.12 0 0 1 3 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.obqscbcxp {
  stroke-opacity: 0.4;
  d: path("M3 21h18");
}
</style><g class="nrj6p8qat"><path class="obqscbcxp"/><path class="isvinobou"/></g>`,
		"fallback": "coolicons:cloche-duocolor-round",
	});
}

export default Component;
