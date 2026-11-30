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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z5f5noeyu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 12C13 15.3137 10.3137 18 7 18C3.6863 18 1 15.3137 1 12C1 8.6863 3.6863 6 7 6C10.3137 6 13 8.6863 13 12Z");
  stroke: none;
}

.zn81rbcyr {
  d: path("M12 12L23 12");
}
</style><g class="gp_8x1bzb"><path class="z5f5noeyu"/><path class="zn81rbcyr"/></g>`,
		"fallback": "keyline-icons:line-dot-left-horizontal-sharp-duotone",
	});
}

export default Component;
