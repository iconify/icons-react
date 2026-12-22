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
		"content": `<style>.cngxt-90p {
  d: path("m13 8l-3 3h4l-3 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o0b6tta_z {
  stroke-opacity: 0.4;
  d: path("M12 18H6a2 2 0 0 1-2-2v-5.056a4 4 0 0 1 .422-1.789l1.472-2.944A4 4 0 0 1 9.472 4h5.056a4 4 0 0 1 3.578 2.211l1.472 2.944a4 4 0 0 1 .422 1.79V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 10h1m16 0h1");
}
</style><g class="nrj6p8qat"><path class="o0b6tta_z"/><path class="cngxt-90p"/></g>`,
		"fallback": "coolicons:car-electric-duocolor-round",
	});
}

export default Component;
