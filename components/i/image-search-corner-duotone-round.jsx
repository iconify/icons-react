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
		"content": `<style>.avdhz1bba {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.471M3 16l3-3a2.83 2.83 0 0 1 4 0l1.737 1.737M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m8 12a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.ft5dv1b6b {
  fill: none;
}

.zh3r0-svh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v4.471h-.977a6.834 6.834 0 0 0-8.552 8.551V21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="zh3r0-svh"/><path class="avdhz1bba"/></g>`,
		"fallback": "coolicons:image-search-corner-duotone-round",
	});
}

export default Component;
