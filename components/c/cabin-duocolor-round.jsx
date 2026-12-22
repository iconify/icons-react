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
		"content": `<style>.c9vfqtb-s {
  d: path("M12 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5A4 4 0 0 1 20 11.815V17a4 4 0 0 1-4 4zm5-13.625V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sh3wfdcha {
  stroke-opacity: 0.4;
  d: path("M4.436 10h15.128M10 21v-3a2 2 0 1 1 4 0v3");
}
</style><g class="nrj6p8qat"><path class="sh3wfdcha"/><path class="c9vfqtb-s"/></g>`,
		"fallback": "coolicons:cabin-duocolor-round",
	});
}

export default Component;
