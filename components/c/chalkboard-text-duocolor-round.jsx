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
		"content": `<style>.gw8vjbcdn {
  d: path("M10 17H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M7 8h7m-7 4h3");
}

.nb36jyl8e {
  stroke-opacity: 0.4;
  d: path("m14 19l5-5l2 2l-5 5Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nb36jyl8e"/><path class="gw8vjbcdn"/></g>`,
		"fallback": "coolicons:chalkboard-text-duocolor-round",
	});
}

export default Component;
