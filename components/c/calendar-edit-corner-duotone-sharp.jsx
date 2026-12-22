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
		"content": `<style>.ehhpxubbp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H4V5h16v4M4 9h16M8 3v2m8-2v2m-2 16v-3l4-4l3 3l-4 4Z");
}

.f9e989bvz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 5v4l-1 .015l-2.739 1.375a4 4 0 0 0-1.093.778l-4 4A4 4 0 0 0 10 18v3H4V5Zm-6 13l4-4l3 3l-4 4h-3Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="f9e989bvz"/><path class="ehhpxubbp"/></g>`,
		"fallback": "coolicons:calendar-edit-corner-duotone-sharp",
	});
}

export default Component;
