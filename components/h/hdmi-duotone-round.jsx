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

.h233c3bpg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7h7a2 2 0 0 1 2 2v1.394a2 2 0 0 1-.336 1.11l-3.07 4.605A2 2 0 0 1 15.93 17H8.07a2 2 0 0 1-1.664-.89l-3.07-4.606A2 2 0 0 1 3 10.394V9a2 2 0 0 1 2-2zm-4 4h8");
}

.t83lj1bgh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 7h14a2 2 0 0 1 2 2v1.394c0 .395-.117.781-.336 1.11l-3.07 4.605A2 2 0 0 1 15.93 17H8.07a2 2 0 0 1-1.664-.891l-3.07-4.605A2 2 0 0 1 3 10.394V9a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="t83lj1bgh"/><path class="h233c3bpg"/></g>`,
		"fallback": "coolicons:hdmi-duotone-round",
	});
}

export default Component;
