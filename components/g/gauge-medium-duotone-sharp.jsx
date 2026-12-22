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

.fu-c__bei {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 19A8.485 8.485 0 0 1 6 7a8.485 8.485 0 0 1 12 0a8.485 8.485 0 0 1 0 12Z");
}

.pr7w5cbud {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 19a8.485 8.485 0 1 1 12 0m-6-6V9");
}
</style><g class="ft5dv1b6b"><path class="fu-c__bei"/><path class="pr7w5cbud"/></g>`,
		"fallback": "coolicons:gauge-medium-duotone-sharp",
	});
}

export default Component;
