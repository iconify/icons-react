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
		"content": `<style>.j_psw1y4g {
  d: path("M3 3h18v18H3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.swfisv5vh {
  stroke-opacity: 0.4;
  d: path("M8 10h8m-8 4h8m-5-7L9 17m6-10l-2 10");
}
</style><g class="nrj6p8qat"><path class="swfisv5vh"/><path class="j_psw1y4g"/></g>`,
		"fallback": "coolicons:square-hash-duocolor-sharp",
	});
}

export default Component;
