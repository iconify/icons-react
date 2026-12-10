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
		"content": `<style>.ao736-bqw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 5C5 2.7909 6.7909 1 9 1L9 1C11.2091 1 13 2.7909 13 5L13 11C13 13.2091 11.2091 15 9 15L9 15C6.7909 15 5 13.2091 5 11Z");
  stroke: none;
}

.aw49rubbs {
  d: path("M6 5C6 3.3431 7.3431 2 9 2C10.6569 2 12 3.3431 12 5L12 11C12 12.6569 10.6569 14 9 14C7.3431 14 6 12.6569 6 11ZM15.9291 12C15.4439 15.3923 12.5265 18 9 18C5.134 18 2 14.866 2 11M9 18L9 22M5 22L13 22M16 2L22 8M22 2L16 8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ao736-bqw"/><path class="aw49rubbs"/></g>`,
		"fallback": "keyline-icons:mic-x-two-tone",
	});
}

export default Component;
