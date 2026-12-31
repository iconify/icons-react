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
		"content": `<style>.d6bo4pbzm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c1.911-6.688 10.213-6.073 10.948.974M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.ev_tsw0ne {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.948 9.974h-.002l-.258.026a7 7 0 0 0-.652.072l-.082.01l-.088.021a5.98 5.98 0 0 0-4.459 3.707a1 1 0 0 1-.227.345A4 4 0 0 0 11 17v2H7A5 5 0 0 1 7 9c1.911-6.689 10.213-6.073 10.948.974");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="ev_tsw0ne"/><path class="d6bo4pbzm"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-duotone-sharp",
	});
}

export default Component;
