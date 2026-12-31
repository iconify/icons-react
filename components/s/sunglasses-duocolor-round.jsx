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
		"content": `<style>.hgeqxrbrs {
  stroke-opacity: 0.4;
  d: path("M4 9h16M4 10h16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yi3takdpa {
  d: path("M3 8h8l-1.394 5.575A3.2 3.2 0 0 1 6.5 16a2.83 2.83 0 0 1-2.81-2.48zm18 0h-8l1.394 5.575A3.2 3.2 0 0 0 17.5 16a2.83 2.83 0 0 0 2.81-2.48zM11 8h2");
}
</style><g class="nrj6p8qat"><path class="hgeqxrbrs"/><path class="yi3takdpa"/></g>`,
		"fallback": "coolicons:sunglasses-duocolor-round",
	});
}

export default Component;
