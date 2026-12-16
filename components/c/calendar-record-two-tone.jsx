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
		"content": `<style>.k327c1bnm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4L18 4C20.2091 4 22 5.7909 22 8L22 9C22 9.5523 21.5523 10 21 10L13 10C11.3431 10 10 11.3431 10 13L10 21C10 21.5523 9.5523 22 9 22L6 22C3.7909 22 2 20.2091 2 18L2 8C2 5.7909 3.7909 4 6 4ZM17 12C19.7614 12 22 14.2386 22 17C22 19.7614 19.7614 22 17 22C14.2386 22 12 19.7614 12 17C12 14.2386 14.2386 12 17 12Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tgf04r40j {
  fill: currentColor;
  d: path("M17 16C17.5523 16 18 16.4477 18 17C18 17.5523 17.5523 18 17 18C16.4477 18 16 17.5523 16 17C16 16.4477 16.4477 16 17 16Z");
  stroke: none;
}

.y5ud6hbqx {
  d: path("M9 21L6 21C4.3431 21 3 19.6569 3 18L3 8C3 6.3431 4.3431 5 6 5L18 5C19.6569 5 21 6.3431 21 8L21 9M8 3L8 7M16 3L16 7M17 13C19.2091 13 21 14.7909 21 17C21 19.2091 19.2091 21 17 21C14.7909 21 13 19.2091 13 17C13 14.7909 14.7909 13 17 13Z");
}
</style><g class="nrj6p8qat"><path class="k327c1bnm"/><path class="y5ud6hbqx"/><path class="tgf04r40j"/></g>`,
		"fallback": "keyline-icons:calendar-record-two-tone",
	});
}

export default Component;
