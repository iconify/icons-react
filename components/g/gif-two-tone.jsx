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

.rb7tozbnc {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8.316 9.188C8.005 8.6489 7.3706 8.3859 6.7694 8.5469C6.1682 8.7079 5.7501 9.2526 5.75 9.875L5.75 14.125C5.75 14.8844 6.3656 15.5 7.125 15.5C7.8844 15.5 8.5 14.8844 8.5 14.125L8.5 12.35M12 8.5L12 15.5M18.25 8.5L15.5 8.5L15.5 15.5M15.5 12L17.7 12");
}
</style><g class="nrj6p8qat"><path class="g7_7bto6o"/><path class="ran_cgbqr"/><path class="rb7tozbnc"/></g>`,
		"fallback": "keyline-icons:gif-two-tone",
	});
}

export default Component;
