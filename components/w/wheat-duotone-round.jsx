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
		"content": `<style>.c5t67mbcc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3c-2 1-3 3-2 5c-1-1-2-1-4-1c0 2 0 4 2 5H6q0 6 6 6t6-6h-2c2-1 2-3 2-5c-2 0-3 0-4 1c1-2 0-4-2-5m-2 5l2 2l2-2m-6 4l4 2l4-2m-4-2v4m0 0v4m0 0v3");
}

.ft5dv1b6b {
  fill: none;
}

.rhdkzt2sm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 3c1.927.965 3.028 2.94 2 5c1-1 2-1 4-1c0 1.956.009 3.994-2 5h2q-.003 5.997-6 6q-5.997-.003-6-6h2c-2.009-1.006-2-3.044-2-5c2 0 3 0 4 1c-1.028-2.06.073-4.035 2-5");
}
</style><g class="ft5dv1b6b"><path class="rhdkzt2sm"/><path class="c5t67mbcc"/></g>`,
		"fallback": "coolicons:wheat-duotone-round",
	});
}

export default Component;
