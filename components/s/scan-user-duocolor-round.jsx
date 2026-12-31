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
		"content": `<style>.ly44l6qmn {
  d: path("M3 7a4 4 0 0 1 4-4m10 0a4 4 0 0 1 4 4m0 10a4 4 0 0 1-4 4M7 21a4 4 0 0 1-4-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zykv_bboe {
  stroke-opacity: 0.4;
  d: path("M9 9a3 3 0 1 0 6 0a3 3 0 0 0-6 0m-2 8a7.25 7.25 0 0 1 10 0");
}
</style><g class="nrj6p8qat"><path class="zykv_bboe"/><path class="ly44l6qmn"/></g>`,
		"fallback": "coolicons:scan-user-duocolor-round",
	});
}

export default Component;
