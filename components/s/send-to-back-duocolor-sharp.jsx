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
		"content": `<style>.gjj2vbc3q {
  stroke-opacity: 0.4;
  d: path("M14 8h2v2m-6 6H8v-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x6o9jfbrs {
  d: path("M3 3h7v7H3Zm11 11h7v7h-7Z");
}
</style><g class="nrj6p8qat"><path class="gjj2vbc3q"/><path class="x6o9jfbrs"/></g>`,
		"fallback": "coolicons:send-to-back-duocolor-sharp",
	});
}

export default Component;
