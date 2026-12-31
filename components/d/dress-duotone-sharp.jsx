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

.indr36bol {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 3a4 4 0 0 0 8 0l1 5l-2 4l5 9H4l5-9l-2-4Z");
}

.u652j7bnc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 3L7 8l2 4l-5 9h16l-5-9l2-4l-1-5m-7 9h6m1-9a4 4 0 1 1-8 0");
}
</style><g class="ft5dv1b6b"><path class="indr36bol"/><path class="u652j7bnc"/></g>`,
		"fallback": "coolicons:dress-duotone-sharp",
	});
}

export default Component;
