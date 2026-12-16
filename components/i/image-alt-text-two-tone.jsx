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

.pvxk9xbsd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 14C22 16.2091 20.2091 18 18 18L6 18C3.7909 18 2 16.2091 2 14L2 6Z");
  stroke: none;
}

.r7qerbc8k {
  fill: currentColor;
  d: path("M16 6.5C16.8284 6.5 17.5 7.1716 17.5 8C17.5 8.8284 16.8284 9.5 16 9.5C15.1716 9.5 14.5 8.8284 14.5 8C14.5 7.1716 15.1716 6.5 16 6.5Z");
  stroke: none;
}

.tyapcupkf {
  d: path("M3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 14C21 15.6569 19.6569 17 18 17L6 17C4.3431 17 3 15.6569 3 14L3 6ZM3.2 14.8L7.9393 10.0607C8.5251 9.4749 9.4749 9.4749 10.0607 10.0607L17 17M3 21L13 21M17 21L21 21");
}
</style><g class="nrj6p8qat"><path class="pvxk9xbsd"/><path class="tyapcupkf"/><path class="r7qerbc8k"/></g>`,
		"fallback": "keyline-icons:image-alt-text-two-tone",
	});
}

export default Component;
