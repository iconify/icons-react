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
		"content": `<style>.k_4e5bbzh {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L10 12C10.5523 12 11 11.5523 11 11L11 5ZM17 8.5C16.1716 8.5 15.5 9.1716 15.5 10C15.5 10.8284 16.1716 11.5 17 11.5C17.8284 11.5 18.5 10.8284 18.5 10C18.5 9.1716 17.8284 8.5 17 8.5ZM6.5858 20.4142C6.9477 20.7762 7.4477 21 8 21L19 21C19.2935 21 19.5722 20.9368 19.8233 20.8233L14.0607 15.0607C13.4749 14.4749 12.5251 14.4749 11.9393 15.0607L6.5858 20.4142Z");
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
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="k_4e5bbzh"/><path class="s6h1wob5s"/></g>`,
		"fallback": "keyline-icons:text-to-image-fill",
	});
}

export default Component;
