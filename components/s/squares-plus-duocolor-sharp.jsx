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
		"content": `<style>.cghntbclb {
  d: path("M3 3h7v7H3Zm0 11h7v7H3Zm11 0h7v7h-7Z");
}

.i02ffritz {
  stroke-opacity: 0.4;
  d: path("M14 7h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i02ffritz"/><path class="cghntbclb"/></g>`,
		"fallback": "coolicons:squares-plus-duocolor-sharp",
	});
}

export default Component;
