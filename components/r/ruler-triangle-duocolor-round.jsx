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
		"content": `<style>.k_2oazb8l {
  stroke-opacity: 0.4;
  d: path("M3 9h2m-2 4h4m-4 4h2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zgvuqmjvd {
  d: path("m12 11l8.586 8.586A.828.828 0 0 1 20 21H7a4 4 0 0 1-4-4V4a.828.828 0 0 1 1.414-.586z");
}
</style><g class="nrj6p8qat"><path class="k_2oazb8l"/><path class="zgvuqmjvd"/></g>`,
		"fallback": "coolicons:ruler-triangle-duocolor-round",
	});
}

export default Component;
