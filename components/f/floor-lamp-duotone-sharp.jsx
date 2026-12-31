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

.inqo7ze8s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3h6l3 7H6zm3 7v11m-4 0h8");
}

.p0n2-bbfg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15 3l3 7H6l3-7Z");
}
</style><g class="ft5dv1b6b"><path class="p0n2-bbfg"/><path class="inqo7ze8s"/></g>`,
		"fallback": "coolicons:floor-lamp-duotone-sharp",
	});
}

export default Component;
