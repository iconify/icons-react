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

.q98yrkbou {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m1 2L4 21m9-14l7 14M4 9a8.94 8.94 0 0 0 4 4m0 0a8.94 8.94 0 0 0 8 0m0 0a8.94 8.94 0 0 0 4-4");
}

.uvgm_3bus {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 7a2 2 0 1 1-.001-3.999A2 2 0 0 1 12 7");
}
</style><g class="ft5dv1b6b"><path class="uvgm_3bus"/><path class="q98yrkbou"/></g>`,
		"fallback": "coolicons:drafting-compass-duotone-sharp",
	});
}

export default Component;
