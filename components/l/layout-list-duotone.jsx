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
		"content": `<style>.l2pvoqbke {
  stroke-opacity: 0.4;
  d: path("M13 4L21 4M13 8L17 8M13 16L21 16M13 20L17 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ssg8eab-x {
  fill: currentColor;
  d: path("M2 4C2 2.8954 2.8954 2 4 2L8 2C9.1046 2 10 2.8954 10 4L10 8C10 9.1046 9.1046 10 8 10L4 10C2.8954 10 2 9.1046 2 8ZM2 16C2 14.8954 2.8954 14 4 14L8 14C9.1046 14 10 14.8954 10 16L10 20C10 21.1046 9.1046 22 8 22L4 22C2.8954 22 2 21.1046 2 20Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="l2pvoqbke"/><path class="ssg8eab-x"/></g>`,
		"fallback": "keyline-icons:layout-list-duotone",
	});
}

export default Component;
