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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.jr2d91bxv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11a3.25 3.25 0 0 1-2-3a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8H5zm8-6h5a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8h-5");
}

.mpee-jb0q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 11a3.25 3.25 0 0 1-2-3a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8H5Z");
}
</style><g class="ft5dv1b6b"><path class="mpee-jb0q"/><path class="jr2d91bxv"/></g>`,
		"fallback": "coolicons:bread-duotone-sharp",
	});
}

export default Component;
