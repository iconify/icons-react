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
		"content": `<style>.eba1kd6jm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.5 2C16.759 2 17.9448 2.5925 18.7002 3.5996L20.5996 6.1338C20.7076 6.2779 20.7942 6.4351 20.8594 6.6006C20.8702 6.6254 20.8789 6.651 20.8877 6.6768C20.9607 6.8865 21 7.108 21 7.333L21 12C21 12.5523 20.5523 13 20 13C19.4477 13 19 12.5523 19 12L19 8L5 8L5 18C5 19.1046 5.8954 20 7 20L10 20C10.5523 20 11 20.4477 11 21C11 21.5523 10.5523 22 10 22L7 22C4.7909 22 3 20.2092 3 18L3 7.333C3 7.108 3.0393 6.8866 3.1123 6.6768C3.1211 6.651 3.1298 6.6254 3.1406 6.6006C3.2058 6.4351 3.2923 6.2779 3.4004 6.1338L5.2998 3.5996C6.0552 2.5925 7.241 2 8.5 2Z");
  stroke: none;
}

.gfrdyq0be {
  d: path("M15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11M17 16L17 21M14.5 18.5L19.5 18.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="eba1kd6jm"/><path class="gfrdyq0be"/></g>`,
		"fallback": "keyline-icons:shopping-bag-plus-two-tone",
	});
}

export default Component;
