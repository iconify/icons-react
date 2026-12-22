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
		"content": `<style>.e3p1jkv4s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 14H9a.414.414 0 0 1-.293-.707l2.586-2.586a1 1 0 0 1 1.414 0l2.586 2.586A.415.415 0 0 1 15 14Z");
}

.ft5dv1b6b {
  fill: none;
}

.yfnw_vpfk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 14H9a.414.414 0 0 1-.293-.707l2.586-2.586a1 1 0 0 1 1.414 0l2.586 2.586c.26.26.076.707-.293.707z");
}
</style><g class="ft5dv1b6b"><path class="e3p1jkv4s"/><path class="yfnw_vpfk"/></g>`,
		"fallback": "coolicons:caret-up-duotone-round",
	});
}

export default Component;
