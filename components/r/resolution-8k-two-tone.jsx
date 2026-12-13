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
		"content": `<style>.g7_7bto6o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 3H19C21.2091 3 23 4.7909 23 7V17C23 19.2091 21.2091 21 19 21H5C2.7909 21 1 19.2091 1 17V7C1 4.7909 2.7909 3 5 3Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ran_cgbqr {
  d: path("M5 4H19C20.6569 4 22 5.3431 22 7V17C22 18.6569 20.6569 20 19 20H5C3.3431 20 2 18.6569 2 17V7C2 5.3431 3.3431 4 5 4Z");
}

.yec4l1bvy {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.935 11.76C6.8967 11.76 6.055 10.9183 6.055 9.88C6.055 8.8417 6.8967 8 7.935 8C8.9733 8 9.815 8.8417 9.815 9.88C9.815 10.9183 8.9733 11.76 7.935 11.76ZM7.935 11.76C9.1058 11.76 10.055 12.7092 10.055 13.88C10.055 15.0508 9.1058 16 7.935 16C6.7642 16 5.815 15.0508 5.815 13.88C5.815 12.7092 6.7642 11.76 7.935 11.76ZM13.685 8L13.685 16M18.185 8L13.685 12.96M15.485 11.2L18.185 16");
}
</style><g class="nrj6p8qat"><path class="g7_7bto6o"/><path class="ran_cgbqr"/><path class="yec4l1bvy"/></g>`,
		"fallback": "keyline-icons:resolution-8k-two-tone",
	});
}

export default Component;
