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

.uhkl0vp0n {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 15v5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-5H9a1 1 0 0 1-1-1v-1.5a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5V14a1 1 0 0 1-1 1zM10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.ycmx5557t {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 5m4 10v5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-5H9a1 1 0 0 1-1-1v-1.5a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5V14a1 1 0 0 1-1 1Z");
}
</style><g class="ft5dv1b6b"><path class="ycmx5557t"/><path class="uhkl0vp0n"/></g>`,
		"fallback": "coolicons:man-duotone-round",
	});
}

export default Component;
