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
		"content": `<style>.j8bqrtbri {
  d: path("M3 10a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y_yp34b1m {
  stroke-opacity: 0.4;
  d: path("M10.404 4a2 2 0 0 1 2.124-.961l6.864 1.373a2 2 0 0 1 1.57 2.353l-1.766 8.825A2 2 0 0 1 18 17.046");
}
</style><g class="nrj6p8qat"><path class="y_yp34b1m"/><path class="j8bqrtbri"/></g>`,
		"fallback": "coolicons:cards-duocolor",
	});
}

export default Component;
