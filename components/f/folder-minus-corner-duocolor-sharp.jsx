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

.wkpxr83ft {
  d: path("M11.535 20H3V4h7l2 2h9v7");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="wkpxr83ft"/></g>`,
		"fallback": "coolicons:folder-minus-corner-duocolor-sharp",
	});
}

export default Component;
