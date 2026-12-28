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
		"content": `<style>.i5lreob8u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 8L19 20C19 21.6569 17.6569 23 16 23L8 23C6.3431 23 5 21.6569 5 20L5 15.4811C5 14.4051 5.6885 13.4497 6.7095 13.1094L16.9999 9.6793L17 8C17 5.2386 14.7614 3 12 3C9.2386 3 7 5.2386 7 8C7 8.5523 6.5523 9 6 9C5.4477 9 5 8.5523 5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8Z");
  stroke: none;
}

.ke0c9ubsc {
  d: path("M10 17.8L14 17.8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i5lreob8u"/><path class="ke0c9ubsc"/></g>`,
		"fallback": "keyline-icons:door-hanger-duotone",
	});
}

export default Component;
