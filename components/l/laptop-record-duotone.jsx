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
		"content": `<style>.fvbfmbcyv {
  d: path("M18 4C20.2091 4 22 5.7909 22 8C22 10.2091 20.2091 12 18 12C15.7909 12 14 10.2091 14 8C14 5.7909 15.7909 4 18 4Z");
}

.ig5mu0dxr {
  fill: currentColor;
  d: path("M18 7C18.5523 7 19 7.4477 19 8C19 8.5523 18.5523 9 18 9C17.4477 9 17 8.5523 17 8C17 7.4477 17.4477 7 18 7Z");
  stroke: none;
}

.l220_eeiz {
  stroke-opacity: 0.4;
  d: path("M4 16L4 6C4 4.8954 4.8954 4 6 4L10 4M2.5 16L21.5 16C21.7761 16 22 16.2239 22 16.5L22 18C22 19.1046 21.1046 20 20 20L4 20C2.8954 20 2 19.1046 2 18L2 16.5C2 16.2239 2.2239 16 2.5 16Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="l220_eeiz"/><path class="fvbfmbcyv"/><path class="ig5mu0dxr"/></g>`,
		"fallback": "keyline-icons:laptop-record-duotone",
	});
}

export default Component;
