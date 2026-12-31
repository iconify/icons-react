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
		"content": `<style>.a73-wq1qj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m16.5 11.5l-4-4L15 5a1.415 1.415 0 0 1 2 0l2 2a1.415 1.415 0 0 1 0 2Zm-3 3L8 20H4v-4l5.5-5.5Z");
}

.dqezybb3y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m4 16l5.5-5.5M13 7l2-2a1.414 1.414 0 0 1 2 0l2 2a1.414 1.414 0 0 1 0 2l-2 2m-3.5 3.5L8 20m0 0H4v-4M2 3l19 19");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="a73-wq1qj"/><path class="dqezybb3y"/></g>`,
		"fallback": "coolicons:pencil-off-duotone",
	});
}

export default Component;
