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
		"content": `<style>.mw56tgbot {
  d: path("m10 11l2.106 4.211A1.236 1.236 0 0 1 11 17H5a1.236 1.236 0 0 1-1.106-1.789L6 11a1.07 1.07 0 0 1-.89-1.664l2.335-3.504a.667.667 0 0 1 1.11 0l2.336 3.504A1.07 1.07 0 0 1 10 11m-2 6v4");
}

.nfqqsmbwe {
  stroke-opacity: 0.4;
  d: path("m14 6l1.445-2.168a.69.69 0 0 1 1.136-.018l3.257 4.559A1.03 1.03 0 0 1 19 10h-1l2.212 5.162A1.32 1.32 0 0 1 19 17h-2m0 0v4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nfqqsmbwe"/><path class="mw56tgbot"/></g>`,
		"fallback": "coolicons:trees-duocolor-round",
	});
}

export default Component;
