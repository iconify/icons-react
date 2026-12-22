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

.o-_87schc {
  d: path("M5 10V5a2 2 0 0 1 2-2h6m6 6v1m-6-7l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}

.wqm3h19wa {
  stroke-opacity: 0.4;
  d: path("M10 14a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Zm-6 6a1 1 0 1 1 2 0a1 1 0 0 1-2 0m14 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0M4 15h6m4 0h6M5 20c0-3 2-5 5-5m9 5c0-3-2-5-5-5");
}
</style><g class="nrj6p8qat"><path class="wqm3h19wa"/><path class="o-_87schc"/></g>`,
		"fallback": "coolicons:file-vector-duocolor",
	});
}

export default Component;
