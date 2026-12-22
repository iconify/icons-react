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
		"content": `<style>.fhm1yrbxf {
  stroke-opacity: 0.4;
  d: path("m13 13l2.298-6.127a1.288 1.288 0 0 1 2.116-.459l3 3A2 2 0 0 1 21 10.828V14a1 1 0 0 1-1 1h-.382a1 1 0 0 1-.894-.553L18 13");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ojltiye1q {
  d: path("M3 18a2 2 0 0 1 2-2h8a2 2 0 1 1 0 4H5a2 2 0 0 1-2-2m3-2V9.5A1.5 1.5 0 0 1 7.5 8h.672a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 13 12.828V16m-7-4h6");
}
</style><g class="nrj6p8qat"><path class="fhm1yrbxf"/><path class="ojltiye1q"/></g>`,
		"fallback": "coolicons:excavator-duocolor-round",
	});
}

export default Component;
