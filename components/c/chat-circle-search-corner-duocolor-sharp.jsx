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

.ozn_t7bmd {
  stroke-opacity: 0.4;
  d: path("M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.qdjasibxh {
  d: path("M11.379 20.923A9 9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.923-4.621");
}
</style><g class="nrj6p8qat"><path class="ozn_t7bmd"/><path class="qdjasibxh"/></g>`,
		"fallback": "coolicons:chat-circle-search-corner-duocolor-sharp",
	});
}

export default Component;
