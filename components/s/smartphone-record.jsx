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
		"content": `<style>.fe4a4gbup {
  fill: currentColor;
  d: path("M15 17C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o6-ezwy8x {
  d: path("M7 21.4641L7 21.4641C5.7624 20.7496 5 19.4291 5 18L5 6C5 3.7909 6.7909 2 9 2L15 2C17.2091 2 19 3.7909 19 6L19 10M10.5 6L13.5 6M15 14C17.2091 14 19 15.7909 19 18C19 20.2091 17.2091 22 15 22C12.7909 22 11 20.2091 11 18C11 15.7909 12.7909 14 15 14Z");
}
</style><g class="nrj6p8qat"><path class="o6-ezwy8x"/><path class="fe4a4gbup"/></g>`,
		"fallback": "keyline-icons:smartphone-record",
	});
}

export default Component;
