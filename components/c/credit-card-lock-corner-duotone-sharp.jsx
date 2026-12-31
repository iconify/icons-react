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

.oe99exzml {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m21 9l-1 .012l-3.706 1.23a5.9 5.9 0 0 0-2.183 1.181a5.9 5.9 0 0 0-1.704 2.387a1 1 0 0 1-.227.345A4 4 0 0 0 11 17v2H3V5h18Z");
}

.v2v9m9bge {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v4M3 9h18M7 15h4m4 2h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="oe99exzml"/><path class="v2v9m9bge"/></g>`,
		"fallback": "coolicons:credit-card-lock-corner-duotone-sharp",
	});
}

export default Component;
