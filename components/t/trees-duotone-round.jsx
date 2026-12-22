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
		"content": `<style>.dmsm1zbbz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 11l2.106 4.211A1.236 1.236 0 0 1 11 17H5a1.236 1.236 0 0 1-1.106-1.789L6 11a1.07 1.07 0 0 1-.89-1.664l2.335-3.504a.667.667 0 0 1 1.11 0l2.336 3.504A1.07 1.07 0 0 1 10 11m-2 6v4m6-15l1.445-2.168a.69.69 0 0 1 1.136-.018l3.257 4.559A1.03 1.03 0 0 1 19 10h-1l2.212 5.162A1.32 1.32 0 0 1 19 17h-2m0 0v4");
}

.ft5dv1b6b {
  fill: none;
}

.ymxyehbza {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10 11l2.106 4.211A1.236 1.236 0 0 1 11 17H5a1.236 1.236 0 0 1-1.106-1.789L6 11a1.071 1.071 0 0 1-.891-1.664l2.336-3.504a.67.67 0 0 1 1.11 0l2.336 3.504A1.071 1.071 0 0 1 10 11");
}
</style><g class="ft5dv1b6b"><path class="ymxyehbza"/><path class="dmsm1zbbz"/></g>`,
		"fallback": "coolicons:trees-duotone-round",
	});
}

export default Component;
