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

.sgsjoi8_a {
  d: path("M7 11a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Zm3-2V8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1");
}

.tbbad3b2i {
  stroke-opacity: 0.4;
  d: path("M12 7V3M9 3h4a2 2 0 0 1 2 2");
}
</style><g class="nrj6p8qat"><path class="tbbad3b2i"/><path class="sgsjoi8_a"/></g>`,
		"fallback": "coolicons:soap-dispenser-duocolor",
	});
}

export default Component;
