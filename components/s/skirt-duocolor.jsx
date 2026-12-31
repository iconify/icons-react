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

.roi9k16cn {
  d: path("m17 8l3.368 10.103A1.442 1.442 0 0 1 19 20H5a1.442 1.442 0 0 1-1.368-1.897L7 8m3 0L9 20m5-12l1 12");
}

.zobnb07-j {
  stroke-opacity: 0.4;
  d: path("M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 8h10");
}
</style><g class="nrj6p8qat"><path class="zobnb07-j"/><path class="roi9k16cn"/></g>`,
		"fallback": "coolicons:skirt-duocolor",
	});
}

export default Component;
