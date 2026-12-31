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
		"content": `<style>.cz_58pb0m {
  stroke-opacity: 0.4;
  d: path("M14 6a2 2 0 1 1 0 4m3.536-5.536L18.95 3.05M19 8h2m-3.464 3.536l1.414 1.414");
}

.njoo6ks6c {
  d: path("M7 12V5a2 2 0 1 1 4 0v7a4.472 4.472 0 1 1-4 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cz_58pb0m"/><path class="njoo6ks6c"/></g>`,
		"fallback": "coolicons:thermometer-sun-duocolor-sharp",
	});
}

export default Component;
