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

.p6tnb3xhx {
  d: path("M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm0 9h16");
}

.sr3_d6bwh {
  stroke-opacity: 0.4;
  d: path("m9 8l3 3l3-3");
}
</style><g class="nrj6p8qat"><path class="sr3_d6bwh"/><path class="p6tnb3xhx"/></g>`,
		"fallback": "coolicons:panel-bottom-close-duocolor",
	});
}

export default Component;
