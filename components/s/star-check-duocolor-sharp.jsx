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
		"content": `<style>.a8ln6xzwc {
  stroke-opacity: 0.4;
  d: path("m9.5 13l2 2l3-3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zhrqf2vcz {
  d: path("m12 3l3 6l7 1l-5 5l1 6l-6-3l-6 3l1-6l-5-5l7-1z");
}
</style><g class="nrj6p8qat"><path class="a8ln6xzwc"/><path class="zhrqf2vcz"/></g>`,
		"fallback": "coolicons:star-check-duocolor-sharp",
	});
}

export default Component;
