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

.ql52t6-8v {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2-6l-2 6m16-6l2 6M9 8l3 3l3-3m-3 3V3");
}

.rdgdzwt9y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 13h4c.763 0 1.479.48 2 1s1.237 1 2 1h2c.763 0 1.479-.48 2-1s1.237-1 2-1h4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}
</style><g class="ft5dv1b6b"><path class="rdgdzwt9y"/><path class="ql52t6-8v"/></g>`,
		"fallback": "coolicons:inbox-download-duotone",
	});
}

export default Component;
