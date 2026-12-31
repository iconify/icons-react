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

.mfu6btw9d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 12.64l1.423-4.725a1.684 1.684 0 0 1 2.366-1.02l1.317.658a2 2 0 0 0 1.788 0l1.317-.659a1.684 1.684 0 0 1 2.366 1.021L18 12.64M12 12c5 0 9 1 9 3s-4 3-9 3s-9-1-9-3s4-3 9-3");
}

.qbqzz6b-a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m6 12.64l1.423-4.725a1.682 1.682 0 0 1 2.366-1.021l1.317.659a2 2 0 0 0 1.788 0l1.317-.659a1.687 1.687 0 0 1 2.366 1.021L18 12.64h-.007c1.088.293 3.005.963 3.007 2.36c0 2-4 3-9 3s-9-1-9-3c.002-1.397 1.919-2.067 3.007-2.36Z");
}
</style><g class="ft5dv1b6b"><path class="qbqzz6b-a"/><path class="mfu6btw9d"/></g>`,
		"fallback": "coolicons:hat-duotone-round",
	});
}

export default Component;
