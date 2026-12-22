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
		"content": `<style>.eermz00td {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 16.019V20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-3.985A4 4 0 0 0 12 16.019");
}

.ft5dv1b6b {
  fill: none;
}

.ppk3xcc9b {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6m-4 4l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="eermz00td"/><path class="ppk3xcc9b"/></g>`,
		"fallback": "coolicons:note-close-corner-duotone",
	});
}

export default Component;
