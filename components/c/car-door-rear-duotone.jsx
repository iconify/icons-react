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
		"content": `<style>.h-l2v2bbm {
  fill: currentColor;
  d: path("M6.0347 10L13.4145 4.5441C13.4827 4.4937 13.5443 4.4347 13.5976 4.3687C13.7771 4.1467 14.0847 4 14.4 4L19 4C19.5523 4 20 4.4477 20 5L20 10Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pqn82qwea {
  d: path("M11.5 15L14.5 15");
}

.tpch_n65k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 12L22 5C22 3.3431 20.6569 2 19 2L14.4 2C13.5606 2 12.7141 2.3541 12.1339 3.0037L2.4055 10.1959C2.1505 10.3844 2 10.6828 2 11L2 14.5C2 15.3284 2.6716 16 3.5 16C5.9853 16 8 18.0147 8 20.5C8 21.3284 8.6716 22 9.5 22L19 22C20.6569 22 22 20.6569 22 19Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tpch_n65k"/><path class="h-l2v2bbm"/><path class="pqn82qwea"/></g>`,
		"fallback": "keyline-icons:car-door-rear-duotone",
	});
}

export default Component;
