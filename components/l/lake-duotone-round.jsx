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

.isazybwbv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 9H5c-.738 0-1.369-.631-1-1l4-4a1.414 1.414 0 0 1 2 0l2 2a1.414 1.414 0 0 0 2 0l1-1a1.414 1.414 0 0 1 2 0l3 3c.369.369-.262 1-1 1zm-8 6c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2M4 21c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2");
}

.lf5kwwbfb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9H5c-.738 0-1.369-.631-1-1l4-4a1.415 1.415 0 0 1 2 0l2 2a1.415 1.415 0 0 0 2 0l1-1a1.415 1.415 0 0 1 2 0l3 3c.369.369-.262 1-1 1");
}
</style><g class="ft5dv1b6b"><path class="lf5kwwbfb"/><path class="isazybwbv"/></g>`,
		"fallback": "coolicons:lake-duotone-round",
	});
}

export default Component;
