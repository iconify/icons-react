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

.oco0hpw-y {
  d: path("M11.735 20.94A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.892-3.034");
}

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="oco0hpw-y"/></g>`,
		"fallback": "coolicons:chat-circle-minus-corner-duocolor-sharp",
	});
}

export default Component;
