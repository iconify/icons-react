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

.ypxwz6fsw {
  stroke-opacity: 0.4;
  d: path("m7 13l.82-8.199A2 2 0 0 1 9.81 3h4.38a2 2 0 0 1 1.99 1.801L17 13");
}

.zbod6qbvi {
  d: path("M5 15a2 2 0 0 1 2-2h10a2 2 0 1 1 0 4H7a2 2 0 0 1-2-2m2 2v4m10-4v4");
}
</style><g class="nrj6p8qat"><path class="ypxwz6fsw"/><path class="zbod6qbvi"/></g>`,
		"fallback": "coolicons:chair-duocolor",
	});
}

export default Component;
