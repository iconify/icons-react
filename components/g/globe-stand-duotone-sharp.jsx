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

.ojolnsbdd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 9a4 4 0 1 0 8 0a4 4 0 0 0-8 0m9.657-5.657A8 8 0 1 1 5.343 14.657M11 17v4m-4 0h8");
}

.vw1-pbbmy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 9a4 4 0 1 1 8 0a4 4 0 0 1-8 0");
}
</style><g class="ft5dv1b6b"><path class="vw1-pbbmy"/><path class="ojolnsbdd"/></g>`,
		"fallback": "coolicons:globe-stand-duotone-sharp",
	});
}

export default Component;
