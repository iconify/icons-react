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
		"content": `<style>.h_rkl3bbc {
  d: path("M10 18L5 18C3.3432 18 2 16.6569 2 15L2 5C2 3.3431 3.3432 2 5 2L19 2C20.6569 2 22 3.3431 22 5L22 10M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5M18 20C18 21.1046 17.1046 22 16 22C14.8954 22 14 21.1046 14 20C14 18.8954 14.8954 18 16 18C17.1046 18 18 18.8954 18 20ZM17.4142 18.5858L21.5 14.5M20.4393 15.5607L22 17.1214");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qnhh6cchh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 1L19 1C21.2091 1 23 2.7909 23 5L23 10C23 10.5523 22.5523 11 22 11L14 11C12.3431 11 11 12.3431 11 14L11 18C11 18.5523 10.5523 19 10 19L5 19C2.7909 19 1 17.2091 1 15L1 5C1 2.7909 2.7909 1 5 1Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="qnhh6cchh"/><path class="h_rkl3bbc"/></g>`,
		"fallback": "keyline-icons:mail-key-two-tone",
	});
}

export default Component;
