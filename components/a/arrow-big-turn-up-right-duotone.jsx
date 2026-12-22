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

.p0g420bjr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 14c-3 0-6 4-8 7c1-8 3-13 8-13h1a1 1 0 0 0 1-1V4c0-.369.631-.369 1 0l6 6a1.415 1.415 0 0 1 0 2l-6 6c-.369.369-1 .369-1 0v-3a1 1 0 0 0-1-1Z");
}

.puqbu2bai {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21c2-3 5-7 8-7h1a1 1 0 0 1 1 1v3c0 .369.631.369 1 0l6-6a1.414 1.414 0 0 0 0-2l-6-6c-.369-.369-1-.369-1 0v3a1 1 0 0 1-1 1h-1c-5 0-7 5-8 13");
}
</style><g class="ft5dv1b6b"><path class="p0g420bjr"/><path class="puqbu2bai"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-duotone",
	});
}

export default Component;
