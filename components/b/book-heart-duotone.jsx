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

.p7t8d2s1u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 1L16 1C18.2091 1 20 2.7909 20 5L20 11C20 11.5523 19.5523 12 19 12L13 12C11.3431 12 10 13.3431 10 15L10 22C10 22.5523 9.5523 23 9 23L5 23C3.3431 23 2 21.6569 2 20L2 5C2 2.7909 3.7909 1 6 1Z");
  stroke: none;
}

.udylcebyi {
  d: path("M3 20C3 18.8954 3.8954 18 5 18L9 18M7 6L7 14M17 22C15.175 20.4846 13 19.1806 13 17.2361C13 16.0011 14.0745 15 15.4 15C16 15 16.537 15.2123 17 15.5833C17.463 15.2123 18 15 18.6 15C19.9255 15 21 16.0011 21 17.2361C21 19.1806 18.825 20.4846 17 22Z");
}
</style><g class="nrj6p8qat"><path class="p7t8d2s1u"/><path class="udylcebyi"/></g>`,
		"fallback": "keyline-icons:book-heart-duotone",
	});
}

export default Component;
