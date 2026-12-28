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
		"content": `<style>.bc3uxsjcj {
  d: path("M2 21L8 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qcxa3rbbu {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 14L8 21L2 21L2 5C2 3.3431 3.3431 2 5 2C6.6569 2 8 3.3431 8 5L8 7L20.5 7C21.8807 7 23 8.1193 23 9.5L23 11.5C23 12.8807 21.8807 14 20.5 14ZM10.032 12L12.268 12L13.768 9L11.532 9ZM15.032 12L17.268 12L18.768 9L16.532 9Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="qcxa3rbbu"/><path class="bc3uxsjcj"/></g>`,
		"fallback": "keyline-icons:barrier-gate-fill",
	});
}

export default Component;
