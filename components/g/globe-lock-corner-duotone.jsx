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

.sok4xcwmp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.457 12.688A5 5 0 0 0 9 17v3c0 .165 0 .331.019.495a9.002 9.002 0 1 1 11.839-10.098a6.006 6.006 0 0 0-9.401 2.291");
}

.x-rcgdcvu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.592 9.313A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 5.626 8.346M12 3c-2.21 0-4 4.03-4 9c0 1.238.111 2.419.312 3.492M12 3c1.762 0 3.256 2.561 3.79 6.117M3 12h8m2 5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1Zm2-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="sok4xcwmp"/><path class="x-rcgdcvu"/></g>`,
		"fallback": "coolicons:globe-lock-corner-duotone",
	});
}

export default Component;
