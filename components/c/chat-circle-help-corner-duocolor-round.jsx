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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rbjq20bia {
  stroke-opacity: 0.4;
  d: path("M16 16a2 2 0 1 1 2 2m0 3h.01");
}

.su9q87x9s {
  d: path("M13.387 20.836A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.727-5.958");
}
</style><g class="nrj6p8qat"><path class="rbjq20bia"/><path class="su9q87x9s"/></g>`,
		"fallback": "coolicons:chat-circle-help-corner-duocolor-round",
	});
}

export default Component;
