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
		"content": `<style>.lkjdjub4k {
  d: path("M10 17H3V3h18v7M7 12c1-3 2-4 3-4c2 0 0 4 2 4c1 0 1-1 2-2");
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
</style><g class="nrj6p8qat"><path class="nb36jyl8e"/><path class="lkjdjub4k"/></g>`,
		"fallback": "coolicons:chalkboard-duocolor-sharp",
	});
}

export default Component;
