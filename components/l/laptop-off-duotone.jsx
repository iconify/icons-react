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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rxush55lz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20.8715 20.8715C20.5957 20.9551 20.3031 21 20 21L4 21C2.3431 21 1 19.6569 1 18L1 16.5C1 15.6716 1.6716 15 2.5 15L3 15L3 6C3 5.1716 3.3358 4.4216 3.8787 3.8787L17 17L3 17L3 18C3 18.5523 3.4477 19 4 19L19 19ZM19.2929 15.0503L8.9497 4.7071C8.7622 4.5196 8.6568 4.2652 8.6568 4C8.6568 3.4477 9.1045 3 9.6568 3L18 3C19.6569 3 21 4.3431 21 6L21 14.3432C21 14.8955 20.5523 15.3432 20 15.3432C19.7348 15.3432 19.4804 15.2378 19.2929 15.0503Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="rxush55lz"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:laptop-off-duotone",
	});
}

export default Component;
