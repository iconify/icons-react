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
		"content": `<style>.bbb672bsr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20.6465 20.6465C20.1443 20.8736 19.5869 21 19 21L5 21C2.7909 21 1 19.2091 1 17L1 7C1 5.3778 1.9657 3.9811 3.3535 3.3535L20.6465 20.6465ZM19 3C21.2091 3 23 4.7909 23 7L23 16.3431C23 16.7476 22.7564 17.1122 22.3827 17.267C22.009 17.4218 21.5789 17.3363 21.2929 17.0503L8.9497 4.7071C8.6637 4.4211 8.5782 3.991 8.733 3.6173C8.8878 3.2436 9.2524 3 9.6569 3L19 3Z");
  stroke: none;
}

.fst2k-uxy {
  d: path("M19.8715 19.8715C19.5957 19.9551 19.3031 20 19 20L5 20C3.3432 20 2 18.6569 2 17L2 7C2 5.6462 2.8967 4.5019 4.1285 4.1285M2 7L10.7786 10.7786M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="bbb672bsr"/><path class="fst2k-uxy"/></g>`,
		"fallback": "keyline-icons:mail-off-two-tone",
	});
}

export default Component;
