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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w41okhhhv {
  d: path("M5 11h14v10H5Zm7 0V9m-7 7H3m16 0h2");
}

.wj80fd24r {
  stroke-opacity: 0.4;
  d: path("M9 15v2m6-2v2M12 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}
</style><g class="nrj6p8qat"><path class="wj80fd24r"/><path class="w41okhhhv"/></g>`,
		"fallback": "coolicons:agent-duocolor-sharp",
	});
}

export default Component;
