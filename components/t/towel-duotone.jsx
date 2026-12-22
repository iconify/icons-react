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
		"content": `<style>.f6nbkc1_c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 18V5h10v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2");
}

.fb5kxebbc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 5v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5M3 3v4m18-4v4M3 5h18M7 12h10M7 16h10");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="f6nbkc1_c"/><path class="fb5kxebbc"/></g>`,
		"fallback": "coolicons:towel-duotone",
	});
}

export default Component;
