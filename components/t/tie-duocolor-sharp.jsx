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
		"content": `<style>.g4en1mbxn {
  stroke-opacity: 0.4;
  d: path("M10 7L8 3h8l-2 4Z");
}

.ivcflmbhg {
  d: path("m14 7l3 9l-5 5l-5-5l3-9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="g4en1mbxn"/><path class="ivcflmbhg"/></g>`,
		"fallback": "coolicons:tie-duocolor-sharp",
	});
}

export default Component;
