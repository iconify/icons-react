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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.olt2mc-jh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.9734 15.2301C15.8695 15.6715 15.4731 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 14.125L10.39 12.0338C10.7456 11.7226 11.2705 11.7028 11.6485 11.9864L15.9734 15.2301Z");
  stroke: none;
}

.sn7xgf6pd {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 6L15 6C16.6569 6 18 7.3431 18 9L18 15C18 16.6569 16.6569 18 15 18L9 18C7.3431 18 6 16.6569 6 15L6 9C6 7.3431 7.3431 6 9 6L12 6ZM15.9734 15.2301L11.6485 11.9864C11.2705 11.7028 10.7456 11.7226 10.39 12.0338L8 14.125L8 15C8 15.5523 8.4477 16 9 16L15 16C15.4731 16 15.8695 15.6715 15.9734 15.2301Z");
  stroke: none;
}

.umern85ks {
  stroke-opacity: 0.4;
  d: path("M3 6C3 4.3431 4.3431 3 6 3M10.5 3L13.5 3M18 3C19.6569 3 21 4.3431 21 6M21 10.5L21 13.5M21 18C21 19.6569 19.6569 21 18 21M13.5 21L10.5 21M6 21C4.3431 21 3 19.6569 3 18M3 13.5L3 10.5");
}
</style><g class="nrj6p8qat"><path class="umern85ks"/><path class="olt2mc-jh"/><path clip-rule="evenodd" class="sn7xgf6pd"/></g>`,
		"fallback": "keyline-icons:image-extend-duotone",
	});
}

export default Component;
