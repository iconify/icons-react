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
		"content": `<style>.evqj5f3ra {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m18 9l2.425 8.084A1.488 1.488 0 0 1 19 19h-3.646a2 2 0 0 1-1.857-1.257L12 14l-1.497 3.743A2 2 0 0 1 8.646 19H5c-.997 0-1.712-.96-1.425-1.916L6 9m0 0V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M6 9h12");
}

.ft5dv1b6b {
  fill: none;
}

.tnjd_acsf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18 9l2.425 8.084A1.488 1.488 0 0 1 19 19h-3.646a2 2 0 0 1-1.857-1.257L12 14l-1.497 3.743A2 2 0 0 1 8.646 19H5a1.488 1.488 0 0 1-1.425-1.916L6 9V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z");
}
</style><g class="ft5dv1b6b"><path class="tnjd_acsf"/><path class="evqj5f3ra"/></g>`,
		"fallback": "coolicons:shorts-duotone-round",
	});
}

export default Component;
