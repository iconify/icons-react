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

.s-c8cacmf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h18v18H3Zm9 4l-5 5l5 5l5-5Z");
}

.v41iezbcz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm9 4l5 5l-5 5l-5-5z");
}
</style><g class="ft5dv1b6b"><path class="s-c8cacmf"/><path class="v41iezbcz"/></g>`,
		"fallback": "coolicons:gradient-diamond-duotone-sharp",
	});
}

export default Component;
