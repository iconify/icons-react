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
		"content": `<style>.bnyn2kbzm {
  d: path("m18 7l1.717 12.02A1.735 1.735 0 0 1 18 21h-2.396a2 2 0 0 1-1.952-1.566L12 12l-1.652 7.434A2 2 0 0 1 8.396 21H6a1.735 1.735 0 0 1-1.717-1.98L6 7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uyn7n5q3w {
  stroke-opacity: 0.4;
  d: path("M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M6 7h12");
}
</style><g class="nrj6p8qat"><path class="uyn7n5q3w"/><path class="bnyn2kbzm"/></g>`,
		"fallback": "coolicons:pants-duocolor-round",
	});
}

export default Component;
