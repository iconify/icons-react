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

.sr3_d6bwh {
  stroke-opacity: 0.4;
  d: path("m9 8l3 3l3-3");
}

.y9kxtrb1i {
  d: path("M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm0 7h16");
}
</style><g class="nrj6p8qat"><path class="sr3_d6bwh"/><path class="y9kxtrb1i"/></g>`,
		"fallback": "coolicons:panel-bottom-close-duocolor-round",
	});
}

export default Component;
