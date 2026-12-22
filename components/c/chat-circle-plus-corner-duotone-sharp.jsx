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
		"content": `<style>.a5jsk3l3d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.431 20.926A8.95 8.95 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.926-4.569M15 18h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.p6ksfgdwm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.939 11.494a4.007 4.007 0 0 0-5.705 2.141a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.141 5.705l-.063.987A8.9 8.9 0 0 1 8 20l-5 1l1-5A8.946 8.946 0 0 1 14.87 3.529a8.94 8.94 0 0 1 6.056 7.902Z");
}
</style><g class="ft5dv1b6b"><path class="p6ksfgdwm"/><path class="a5jsk3l3d"/></g>`,
		"fallback": "coolicons:chat-circle-plus-corner-duotone-sharp",
	});
}

export default Component;
