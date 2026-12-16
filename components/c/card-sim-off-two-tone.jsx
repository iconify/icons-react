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
		"content": `<style>.aswt-mybc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20 20C20 21.6569 18.6569 23 17 23L7 23C5.3431 23 4 21.6569 4 20L4 4L20 20ZM13.1716 1C13.9672 1 14.7303 1.3161 15.2929 1.8787L19.1213 5.7071C19.6839 6.2697 20 7.0328 20 7.8284L20 13.3431C20 13.7476 19.7564 14.1122 19.3827 14.267C19.009 14.4218 18.5789 14.3363 18.2929 14.0503L6.9497 2.7071C6.6637 2.4211 6.5782 1.991 6.733 1.6173C6.8878 1.2436 7.2524 1 7.6569 1L13.1716 1Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uwkid_b1d {
  d: path("M19 19L19 20C19 21.1046 18.1046 22 17 22L7 22C5.8954 22 5 21.1046 5 20L5 5M15 15L15 17C15 17.5523 14.5523 18 14 18L10 18C9.4477 18 9 17.5523 9 17L9 13C9 12.4477 9.4477 12 10 12L12 12M2 2L22 22");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="aswt-mybc"/><path class="uwkid_b1d"/></g>`,
		"fallback": "keyline-icons:card-sim-off-two-tone",
	});
}

export default Component;
