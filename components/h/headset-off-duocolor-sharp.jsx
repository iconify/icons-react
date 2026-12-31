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
		"content": `<style>.lyg0gt76w {
  d: path("M5 10a7 7 0 0 1 13.218-3.218M3 10h5v7H3zm18 0v7h-5v-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y7jd9hb1x {
  stroke-opacity: 0.4;
  d: path("M21 15v6h-8M3 22L22 3");
}
</style><g class="nrj6p8qat"><path class="y7jd9hb1x"/><path class="lyg0gt76w"/></g>`,
		"fallback": "coolicons:headset-off-duocolor-sharp",
	});
}

export default Component;
