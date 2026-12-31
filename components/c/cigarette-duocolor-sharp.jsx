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
		"content": `<style>.bipbn9i5t {
  stroke-opacity: 0.4;
  d: path("M13 5c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3m6-6c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rzggvibtd {
  d: path("M3 15h18v4H3Zm5 0v4");
}
</style><g class="nrj6p8qat"><path class="bipbn9i5t"/><path class="rzggvibtd"/></g>`,
		"fallback": "coolicons:cigarette-duocolor-sharp",
	});
}

export default Component;
