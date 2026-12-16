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
		"content": `<style>.iiyc6lbad {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L10 12C10.5523 12 11 11.5523 11 11L11 5ZM10.5 14.5C10.5 13.9477 10.0523 13.5 9.5 13.5C8.9477 13.5 8.5 13.9477 8.5 14.5L8.5 15.5C8.5 16.0523 8.9477 16.5 9.5 16.5C10.0523 16.5 10.5 16.0523 10.5 15.5L10.5 14.5ZM14.5 9.5C14.5 8.9477 14.0523 8.5 13.5 8.5C12.9477 8.5 12.5 8.9477 12.5 9.5L12.5 17.5C12.5 18.0523 12.9477 18.5 13.5 18.5C14.0523 18.5 14.5 18.0523 14.5 17.5L14.5 9.5ZM18.5 11.5C18.5 10.9477 18.0523 10.5 17.5 10.5C16.9477 10.5 16.5 10.9477 16.5 11.5L16.5 15.5C16.5 16.0523 16.9477 16.5 17.5 16.5C18.0523 16.5 18.5 16.0523 18.5 15.5L18.5 11.5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s6h1wob5s {
  d: path("M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="iiyc6lbad"/><path class="s6h1wob5s"/></g>`,
		"fallback": "keyline-icons:text-to-speech-fill",
	});
}

export default Component;
