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
		"content": `<style>.d7fc_eqhq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 1L17 1C19.2091 1 21 2.7909 21 5L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 5C3 2.7909 4.7909 1 7 1Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vlu9noa1m {
  d: path("M7 2L17 2C18.6569 2 20 3.3431 20 5L20 19C20 20.6569 18.6569 22 17 22L7 22C5.3431 22 4 20.6569 4 19L4 5C4 3.3431 5.3431 2 7 2ZM4 6H20M9.6 13.2L11.4 10.8C11.7 10.4 12.3 10.4 12.6 10.8L14.4 13.2C14.7895 13.7193 15 14.3509 15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 14.3509 9.2105 13.7193 9.6 13.2Z");
}
</style><g class="nrj6p8qat"><path class="d7fc_eqhq"/><path class="vlu9noa1m"/></g>`,
		"fallback": "keyline-icons:dishwasher-two-tone",
	});
}

export default Component;
