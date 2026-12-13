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

.oakbx7b6t {
  fill: currentColor;
  d: path("M19.5 2C21.433 2 23 3.567 23 5.5C23 7.433 21.433 9 19.5 9C17.567 9 16 7.433 16 5.5C16 3.567 17.567 2 19.5 2ZM5 7C5.5523 7 6 7.4477 6 8C6 8.5523 5.5523 9 5 9C4.4477 9 4 8.5523 4 8C4 7.4477 4.4477 7 5 7ZM2 4C2.5523 4 3 4.4477 3 5C3 5.5523 2.5523 6 2 6C1.4477 6 1 5.5523 1 5C1 4.4477 1.4477 4 2 4Z");
  stroke: none;
}

.zz9gxcb7x {
  stroke-opacity: 0.4;
  d: path("M18 7.5C16.3333 9.3333 12.4 14.2 12 21C11.8333 19 11.5 14.5 8 11");
}
</style><g class="nrj6p8qat"><path class="zz9gxcb7x"/><path class="oakbx7b6t"/></g>`,
		"fallback": "keyline-icons:motion-path-duotone",
	});
}

export default Component;
