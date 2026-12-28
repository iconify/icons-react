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

.p7te0jbfl {
  d: path("M5 15L15 5M9 19L19 9M5 9L15 19M9 5L19 15");
}

.s5nkgebjs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="s5nkgebjs"/><path class="p7te0jbfl"/></g>`,
		"fallback": "keyline-icons:square-lattice-duotone",
	});
}

export default Component;
