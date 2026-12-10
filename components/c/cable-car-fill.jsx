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
		"content": `<style>.ejl26f22x {
  d: path("M2 7L12 5L22 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v_0pnjv9j {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 9L16 9C18.2092 9 20 10.7908 20 13L20 15L20 18C20 20.2092 18.2092 22 16 22L8 22C5.7908 22 4 20.2092 4 18L4 15L4 13C4 10.7908 5.7908 9 8 9L11 9L11 5C11 4.4477 11.4477 4 12 4C12.5523 4 13 4.4477 13 5ZM6 13L6 14L11 14L11 11L8 11C6.8954 11 6 11.8954 6 13ZM13 11L13 14L18 14L18 13C18 11.8954 17.1046 11 16 11Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="v_0pnjv9j"/><path class="ejl26f22x"/></g>`,
		"fallback": "keyline-icons:cable-car-fill",
	});
}

export default Component;
