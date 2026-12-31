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

.q6menqjor {
  stroke-opacity: 0.4;
  d: path("M19.646 4H7a3 3 0 0 0-3 3v12.646M20.464 5H8a3 3 0 0 0-3 3v12.464M20.873 6H9.5A3.5 3.5 0 0 0 6 9.5v11.373M21 7H11a4 4 0 0 0-4 4v10");
}

.zxk7_zbjo {
  d: path("M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}
</style><g class="nrj6p8qat"><path class="q6menqjor"/><path class="zxk7_zbjo"/></g>`,
		"fallback": "coolicons:inner-shadow-duocolor-round",
	});
}

export default Component;
