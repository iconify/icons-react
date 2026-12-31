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
		"content": `<style>.byhj2hfhj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 3h4v2c1.604 1.605 2.999 3.647 3 6c0 6.5-4 10-10 10c-2.757-.001-6.238-.654-8-3l1-3c6 .5 10-2.5 10-7Z");
}

.en45gjb9r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 3h4v2q3 3 3 6c0 6.5-4 10-10 10c-3.5 0-6.5-1-8-3l1-3c6 .5 10-2.5 10-7Zm4 8a7 7 0 0 1-7 7");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="byhj2hfhj"/><path class="en45gjb9r"/></g>`,
		"fallback": "coolicons:banana-duotone-round",
	});
}

export default Component;
