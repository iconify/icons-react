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

.r01yldbgq {
  stroke-opacity: 0.4;
  d: path("M5 5L3 3m14 2l2-2");
}

.zllrg1mbv {
  d: path("M9 13V5a2 2 0 1 1 4 0v5a2 2 0 1 1 4 0v1a2 2 0 1 1 4 0v5a5 5 0 0 1-5 5h-4c-.64 0-1.36-.36-2-1l-6-6c-2-2 1-5 3-3zm4-3v3m4-2v2");
}
</style><g class="nrj6p8qat"><path class="r01yldbgq"/><path class="zllrg1mbv"/></g>`,
		"fallback": "coolicons:hand-pointer-click-duocolor-round",
	});
}

export default Component;
