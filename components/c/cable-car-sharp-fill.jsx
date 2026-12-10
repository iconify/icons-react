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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s9iyyjozj {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 9L16 9C18.2092 9 20 10.7908 20 13L20 15L20 18C20 20.2092 18.2092 22 16 22L8 22C5.7908 22 4 20.2092 4 18L4 15L4 13C4 10.7908 5.7908 9 8 9L11 9L11 5.0001L13 5.0001ZM6 13L6 14L11 14L11 11L8 11C6.8954 11 6 11.8954 6 13ZM13 11L13 14L18 14L18 13C18 11.8954 17.1046 11 16 11Z");
  stroke: none;
}

.xakqnqbbo {
  d: path("M1.1961 7.1608L12 5L22.8167 2.9831");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="s9iyyjozj"/><path class="xakqnqbbo"/></g>`,
		"fallback": "keyline-icons:cable-car-sharp-fill",
	});
}

export default Component;
