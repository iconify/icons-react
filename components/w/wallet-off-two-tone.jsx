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
		"content": `<style>.dbh3iac7p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20.8284 20.8284C20.1046 21.5523 19.1046 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 5C2 4.1716 2.3358 3.4216 2.8787 2.8787L20.8284 20.8284ZM15 2C17.2091 2 19 3.7909 19 6L19 6.127C20.7661 6.583 22 8.176 22 10L22 15.3431C22 15.7476 21.7564 16.1122 21.3827 16.267C21.009 16.4218 20.5789 16.3363 20.2929 16.0503L7.9497 3.7071C7.6637 3.4211 7.5782 2.991 7.733 2.6173C7.8878 2.2436 8.2524 2 8.6569 2L15 2Z");
  stroke: none;
}

.g_f90q2wd {
  d: path("M20.1213 20.1213C19.5785 20.6642 18.8285 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 5C3 4.4477 3.2239 3.9477 3.5858 3.5858M3 5C3 6.1046 3.8954 7 5 7L7 7M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dbh3iac7p"/><path class="g_f90q2wd"/></g>`,
		"fallback": "keyline-icons:wallet-off-two-tone",
	});
}

export default Component;
