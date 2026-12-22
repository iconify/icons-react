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

.x9bk_9baw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.173 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m2 9a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.zb0zn5bfo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 11v.166A6.83 6.83 0 0 0 11.238 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2");
}
</style><g class="ft5dv1b6b"><path class="zb0zn5bfo"/><path class="x9bk_9baw"/></g>`,
		"fallback": "coolicons:cloud-search-corner-duotone-round",
	});
}

export default Component;
