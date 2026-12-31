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

.syl0nzhjn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm3 4a1 1 0 1 0 2 0a1 1 0 0 0-2 0m0 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0m0 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0m5.5-7.5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 5a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M17 7h.01M17 12h.01M17 17h.01");
}

.vvmflk4-r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h18v18H3Z");
}
</style><g class="ft5dv1b6b"><path class="vvmflk4-r"/><path class="syl0nzhjn"/></g>`,
		"fallback": "coolicons:gradient-duotone-sharp",
	});
}

export default Component;
