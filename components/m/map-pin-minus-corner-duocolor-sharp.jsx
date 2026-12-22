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

.qiq6vk_2x {
  d: path("M11.911 19.541A19 19 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 .945-.143 1.855-.395 2.722M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="qiq6vk_2x"/></g>`,
		"fallback": "coolicons:map-pin-minus-corner-duocolor-sharp",
	});
}

export default Component;
