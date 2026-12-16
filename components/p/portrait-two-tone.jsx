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
		"content": `<style>.gz_k4t85v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 6C4 3.2386 6.2386 1 9 1L15 1C17.7614 1 20 3.2386 20 6L20 18C20 20.7614 17.7614 23 15 23L9 23C6.2386 23 4 20.7614 4 18L4 6Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ppzd9-b4w {
  d: path("M5 6C5 3.7909 6.7909 2 9 2L15 2C17.2091 2 19 3.7909 19 6L19 18C19 20.2091 17.2091 22 15 22L9 22C6.7909 22 5 20.2091 5 18L5 6ZM12 8C13.1046 8 14 8.8954 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.8954 10.8954 8 12 8ZM8 21.873L8 20C8 17.7909 9.7909 16 12 16C14.2091 16 16 17.7909 16 20L16 21.873");
}
</style><g class="nrj6p8qat"><path class="gz_k4t85v"/><path class="ppzd9-b4w"/></g>`,
		"fallback": "keyline-icons:portrait-two-tone",
	});
}

export default Component;
