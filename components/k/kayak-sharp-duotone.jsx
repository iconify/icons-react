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
		"content": `<style>.bf78-5b9n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.4448 5.5879C4.2565 4.0823 5.298 2.6524 6.1885 1.4157C6.3764 1.1547 6.6784 1 7 1C7.3216 1 7.6236 1.1547 7.8115 1.4157C8.702 2.6524 9.7435 4.0823 10.5552 5.5879C11.3661 7.0921 12 8.7631 12 10.5L12 13.5C12 15.2369 11.3661 16.9079 10.5552 18.4121C9.7435 19.9177 8.702 21.3476 7.8115 22.5843C7.6236 22.8453 7.3216 23 7 23C6.6784 23 6.3764 22.8453 6.1885 22.5843C5.298 21.3476 4.2565 19.9177 3.4448 18.4121C2.6339 16.9079 2 15.2369 2 13.5L2 10.5C2 8.7631 2.6339 7.0921 3.4448 5.5879Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tennyqbnu {
  fill: currentColor;
  d: path("M21.0633 14.4328C21.6238 15.3916 22 16.5649 22 18L22 22C22 22.5523 21.5523 23 21 23L16 23C15.4477 23 15 22.5523 15 22L15 18C15 15.0824 16.5446 13.3278 17.8598 12.2318C18.0395 12.082 18.2661 12 18.5 12C18.7339 12 18.9605 12.082 19.1402 12.2318C19.7901 12.7734 20.5086 13.484 21.0633 14.4328Z");
  stroke: none;
}

.uszaj15xd {
  d: path("M7 10L7 14M15.5 3L21.5 3M18.5 3L18.5 13");
}
</style><g class="gp_8x1bzb"><path class="bf78-5b9n"/><path class="uszaj15xd"/><path class="tennyqbnu"/></g>`,
		"fallback": "keyline-icons:kayak-sharp-duotone",
	});
}

export default Component;
