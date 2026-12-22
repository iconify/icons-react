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

.jtmj62z3u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 9l1-3c.5-1.5 1-3 2-3h12c1 0 1.5 1.5 2 3l1 3v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4M3 15h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4");
}

.s47qaqsjz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 9h4c.763 0 1.479.48 2 1s1.237 1 2 1h2c.763 0 1.479-.48 2-1s1.237-1 2-1h4v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}
</style><g class="ft5dv1b6b"><path class="s47qaqsjz"/><path class="jtmj62z3u"/></g>`,
		"fallback": "coolicons:inboxes-duotone",
	});
}

export default Component;
