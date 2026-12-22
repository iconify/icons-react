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
		"content": `<style>.g8js1_qwc {
  stroke-opacity: 0.4;
  d: path("m21 15l-6 6m0-6h.01M21 21h-.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rj5tptb3p {
  d: path("M11 21H4V10l8-7l7.57 6.623");
}
</style><g class="nrj6p8qat"><path class="g8js1_qwc"/><path class="rj5tptb3p"/></g>`,
		"fallback": "coolicons:house-percent-corner-duocolor-sharp",
	});
}

export default Component;
