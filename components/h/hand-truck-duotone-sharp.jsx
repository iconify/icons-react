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

.o87rmzbiz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h2l5.298 14.127m2.575 1.17l7.49-2.808M9 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0m4.34-5.15l7.491-2.809l-2.809-7.49l-7.49 2.809z");
}

.ose4-mtjy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13.341 13.85l-2.809-7.49l7.49-2.809l2.809 7.49Z");
}
</style><g class="ft5dv1b6b"><path class="ose4-mtjy"/><path class="o87rmzbiz"/></g>`,
		"fallback": "coolicons:hand-truck-duotone-sharp",
	});
}

export default Component;
