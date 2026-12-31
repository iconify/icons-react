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
		"content": `<style>.jr8si5nux {
  stroke-opacity: 0.4;
  d: path("M13 5h5a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8h-5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oy1j4abrj {
  d: path("M5 11a3.25 3.25 0 0 1-2-3a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3a3.25 3.25 0 0 1-2 3v8H5z");
}
</style><g class="nrj6p8qat"><path class="jr8si5nux"/><path class="oy1j4abrj"/></g>`,
		"fallback": "coolicons:bread-duocolor-sharp",
	});
}

export default Component;
