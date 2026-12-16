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
		"content": `<style>.bb92xs8od {
  fill: currentColor;
  d: path("M2 13C2 11.3431 3.3431 10 5 10L11 10C12.6569 10 14 11.3431 14 13L14 19C14 20.6569 12.6569 22 11 22L5 22C3.3431 22 2 20.6569 2 19L2 13Z");
  stroke: none;
}

.ibqwfpbue {
  d: path("M21 3L16.6 7.4M16 4L16 7.5C16 7.7761 16.2239 8 16.5 8L20 8M3 6L3 6C3 4.3431 4.3431 3 6 3L6 3M10 3L12 3M21 12L21 14M21 18L21 18C21 19.6569 19.6569 21 18 21L18 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="bb92xs8od"/><path class="ibqwfpbue"/></g>`,
		"fallback": "keyline-icons:scale-down-fill",
	});
}

export default Component;
