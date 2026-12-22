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

.tzvijsbjj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.939 17.818A1.39 1.39 0 0 1 15 19.5l-1.211-.606a4 4 0 0 0-3.578 0L9 19.5a1.39 1.39 0 0 1-1.939-1.682l3.674-11.023a1.333 1.333 0 0 1 2.53 0Z");
}

.w0sfg2n0a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 12l1.94 5.818c.39 1.174-.833 2.236-1.94 1.682l-1.211-.606a4 4 0 0 0-3.578 0L9 19.5c-1.107.554-2.33-.508-1.94-1.682l3.675-11.023c.405-1.216 2.125-1.216 2.53 0z");
}
</style><g class="ft5dv1b6b"><path class="tzvijsbjj"/><path class="w0sfg2n0a"/></g>`,
		"fallback": "coolicons:navigation-alt-duotone-round",
	});
}

export default Component;
