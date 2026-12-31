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
		"content": `<style>.aj-03obmc {
  d: path("M3 3h10v18H3Zm5 0v18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v9mv5ibup {
  stroke-opacity: 0.4;
  d: path("m17 10l2-2l2 2m-4 4l2 2l2-2");
}
</style><g class="nrj6p8qat"><path class="v9mv5ibup"/><path class="aj-03obmc"/></g>`,
		"fallback": "coolicons:elevator-duocolor-sharp",
	});
}

export default Component;
