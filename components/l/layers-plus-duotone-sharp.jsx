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
		"content": `<style>.bpy351njm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 6l4-2l8 4l-8 4l-8-4zm-4 6l8 4m-8 0l8 4m3-2h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.z37p0e-5m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m12 4l8 4l-8 4l-8-4Z");
}
</style><g class="ft5dv1b6b"><path class="z37p0e-5m"/><path class="bpy351njm"/></g>`,
		"fallback": "coolicons:layers-plus-duotone-sharp",
	});
}

export default Component;
