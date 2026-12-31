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
		"content": `<style>.do7483meh {
  stroke-opacity: 0.4;
  d: path("m15.571 8.429l4.313-4.313m-1.06-1.061l2.121 2.121");
}

.ef-ctvbti {
  d: path("M4.61 19.39a5.497 5.497 0 0 1 0-7.78c1.344-1.343 2.759-1.484 4.031-1.484c.849 0 1.273-.424 1.485-1.344c.566-1.98 3.04-2.757 5.445-.353c2.404 2.404 1.626 4.879-.353 5.445c-.92.212-1.344.636-1.344 1.485c0 1.272-.141 2.687-1.485 4.03a5.497 5.497 0 0 1-7.778 0m7.001-7.001l.007.007M6.52 14.934l2.546 2.546");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="do7483meh"/><path class="ef-ctvbti"/></g>`,
		"fallback": "coolicons:guitar-duocolor-sharp",
	});
}

export default Component;
