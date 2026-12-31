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

.ucfw-l0yl {
  stroke-opacity: 0.4;
  d: path("M9.5 13h5");
}

.zhrqf2vcz {
  d: path("m12 3l3 6l7 1l-5 5l1 6l-6-3l-6 3l1-6l-5-5l7-1z");
}
</style><g class="nrj6p8qat"><path class="ucfw-l0yl"/><path class="zhrqf2vcz"/></g>`,
		"fallback": "coolicons:star-minus-duocolor-sharp",
	});
}

export default Component;
