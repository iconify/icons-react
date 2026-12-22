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
		"content": `<style>.b8z5hk0cz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.063 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2.253M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ft5dv1b6b {
  fill: none;
}

.hu_l8jwwv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 6a2 2 0 0 1 2 2v2.253h-.975A8.01 8.01 0 0 0 10.247 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2Z");
}
</style><g class="ft5dv1b6b"><path class="hu_l8jwwv"/><path class="b8z5hk0cz"/></g>`,
		"fallback": "coolicons:folder-clock-corner-duotone",
	});
}

export default Component;
