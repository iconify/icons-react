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
		"content": `<style>.icpkdtbai {
  d: path("M14 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 11M5.8787 21.1213L11.9393 15.0607C12.5251 14.4749 13.4749 14.4749 14.0607 15.0607L20.5 21.5M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p1dac6bsc {
  fill: currentColor;
  d: path("M17 8.5C17.8284 8.5 18.5 9.1716 18.5 10C18.5 10.8284 17.8284 11.5 17 11.5C16.1716 11.5 15.5 10.8284 15.5 10C15.5 9.1716 16.1716 8.5 17 8.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="icpkdtbai"/><path class="p1dac6bsc"/></g>`,
		"fallback": "keyline-icons:audio-to-image",
	});
}

export default Component;
