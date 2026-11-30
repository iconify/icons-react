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
		"content": `<style>.hf5kbdbpu {
  d: path("M21 18L18 21L15 18M18 21L18 9C18 7.3431 16.6569 6 15 6L13 6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o59dwbc0w {
  stroke-opacity: 0.4;
  d: path("M3 6L6 3L9 6M6 3L6 15C6 16.6569 7.3431 18 9 18L11 18");
}
</style><g class="nrj6p8qat"><path class="o59dwbc0w"/><path class="hf5kbdbpu"/></g>`,
		"fallback": "keyline-icons:repeat-2-two-tone",
	});
}

export default Component;
