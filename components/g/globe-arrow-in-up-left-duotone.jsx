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
		"content": `<style>.i6mxalb3z {
  d: path("M22 16L16.5006 16C16.2244 16 16 16.2239 16 16.5L16 22M21 21L16.5 16.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t4y67fbcc {
  stroke-opacity: 0.4;
  d: path("M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12M2 12H22M12 2C14.6667 5 16 8.5 16 12M12 2C9.33333 5 8 8.5 8 12C8 15.5 9.33333 19 12 22");
}
</style><g class="nrj6p8qat"><path class="t4y67fbcc"/><path class="i6mxalb3z"/></g>`,
		"fallback": "keyline-icons:globe-arrow-in-up-left-duotone",
	});
}

export default Component;
