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
		"content": `<style>.c0ugoub8r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19.284 18.284A4 4 0 0 1 17 19H7a4 4 0 0 1-4-4V9c0-1.9 1.325-3.49 3.101-3.899M12 5h5a4 4 0 0 1 4 4v5M3 9h7m6 0h5M7 15h4M3 2l19 19");
}

.ft5dv1b6b {
  fill: none;
}

.j-o7i-y6b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 5h5a4 4 0 0 1 4 4v5Zm7.284 13.284A3.97 3.97 0 0 1 17 19H7a4 4 0 0 1-4-4V9a4.006 4.006 0 0 1 3.101-3.899Z");
}
</style><g class="ft5dv1b6b"><path class="j-o7i-y6b"/><path class="c0ugoub8r"/></g>`,
		"fallback": "coolicons:credit-card-off-duotone-round",
	});
}

export default Component;
