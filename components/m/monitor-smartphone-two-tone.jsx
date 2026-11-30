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
		"content": `<style>.f8mmczb0q {
  d: path("M12 14L5 14C3.3431 14 2 12.6569 2 11L2 5C2 3.3431 3.3431 2 5 2L15 2C16.6569 2 18 3.3431 18 5L18 6M10 14L10 18M8 18L12 18M18 10L20 10C21.1046 10 22 10.8954 22 12L22 20C22 21.1046 21.1046 22 20 22L18 22C16.8954 22 16 21.1046 16 20L16 12C16 10.8954 16.8954 10 18 10Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ron95uv7e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 9L20 9C21.6569 9 23 10.3431 23 12L23 20C23 21.6569 21.6569 23 20 23L18 23C16.3431 23 15 21.6569 15 20L15 12C15 10.3431 16.3431 9 18 9Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ron95uv7e"/><path class="f8mmczb0q"/></g>`,
		"fallback": "keyline-icons:monitor-smartphone-two-tone",
	});
}

export default Component;
