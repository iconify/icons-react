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

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}

.vb6_ixbhh {
  d: path("M12.355 21H4V9h16v4M8 9V7a4 4 0 0 1 8 0v2");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="vb6_ixbhh"/></g>`,
		"fallback": "coolicons:lock-minus-corner-duocolor-sharp",
	});
}

export default Component;
