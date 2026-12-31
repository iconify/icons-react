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
		"content": `<style>.axm_o4brl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h10a4 4 0 0 1 4 4v3.127h-.975a4 4 0 0 0-3.857 1.041l-5 5a4 4 0 0 0-.633.82V16h-.408v1H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4m12 11l2 2l-5 5l-2-2Z");
}

.ft5dv1b6b {
  fill: none;
}

.mkenhsbcs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 17H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M7 12c1-3 2-4 3-4c2 0 0 4 2 4c1 0 1-1 2-2m0 9l5-5l2 2l-5 5Z");
}
</style><g class="ft5dv1b6b"><path class="axm_o4brl"/><path class="mkenhsbcs"/></g>`,
		"fallback": "coolicons:chalkboard-duotone-round",
	});
}

export default Component;
