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

.jim-p_bus {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.4 20.2c-.668.502-1.499.8-2.4.8H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.38 0 2.596.698 3.315 1.761M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m9 12v3m0 3h.01");
}

.kw5tk3b0z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m1.487 7.321l.072.112l.034.057l.033.058l.864-.48A4 4 0 0 0 14 15v1.713l-1.196 2.685l.011.022l.586.78A3.98 3.98 0 0 1 11 21H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4c1.334 0 2.572.653 3.315 1.761Z");
}
</style><g class="ft5dv1b6b"><path class="kw5tk3b0z"/><path class="jim-p_bus"/></g>`,
		"fallback": "coolicons:agent-warning-corner-duotone-round",
	});
}

export default Component;
