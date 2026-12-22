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
		"content": `<style>.ai39fuyze {
  stroke-opacity: 0.4;
  d: path("M8 16v-3l4.293-4.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L11 16z");
}

.n5iafhovj {
  d: path("M4 16a8.944 8.944 0 1 1 4 4l-5 1Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ai39fuyze"/><path class="n5iafhovj"/></g>`,
		"fallback": "coolicons:chat-circle-edit-duocolor-round",
	});
}

export default Component;
