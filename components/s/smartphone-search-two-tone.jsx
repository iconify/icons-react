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
		"content": `<style>.ifasldb2m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 1C17.7614 1 20 3.2386 20 6L20 12C20 12.5523 19.5523 13 19 13L13 13C11.3431 13 10 14.3431 10 16L10 22C10 22.5523 9.5523 23 9 23C6.2386 23 4 20.7614 4 18L4 6C4 3.2386 6.2386 1 9 1Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v9mp81bag {
  d: path("M19 12L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 20.2091 6.7909 22 9 22M13.5 6L10.5 6M18 18.5C18 19.8807 16.8807 21 15.5 21C14.1193 21 13 19.8807 13 18.5C13 17.1193 14.1193 16 15.5 16C16.8807 16 18 17.1193 18 18.5ZM17.5 20.5L19 22");
}
</style><g class="nrj6p8qat"><path class="ifasldb2m"/><path class="v9mp81bag"/></g>`,
		"fallback": "keyline-icons:smartphone-search-two-tone",
	});
}

export default Component;
