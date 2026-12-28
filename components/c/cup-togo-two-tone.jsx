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
		"content": `<style>.dhjq2c8mz {
  d: path("M5.4 7L6.5955 2.7304C6.7164 2.2985 7.11 2 7.5585 2L16.4415 2C16.89 2 17.2836 2.2985 17.4045 2.7304L18.6 7M4 7L20 7M4.7 7L6.4686 20.2643C6.6011 21.2579 7.4486 22 8.451 22L15.549 22C16.5514 22 17.3989 21.2579 17.5314 20.2643L19.3 7M5.2333 11L18.7667 11M6.0333 17L17.9667 17M9.7444 11L10.0111 17M14.2556 11L13.9889 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pulz2dbmv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.6385 7L18.3675 2.4608C18.127 1.6016 17.3337 1 16.4415 1L7.5585 1C6.6663 1 5.873 1.6016 5.6325 2.4608L4.3615 7L3.6911 7L5.4774 20.3965C5.5762 21.1378 5.945 21.7932 6.4748 22.2571C7.0047 22.721 7.703 23 8.451 23L15.549 23C16.297 23 16.9953 22.721 17.5252 22.2571C18.055 21.7932 18.4238 21.1378 18.5226 20.3965L20.3089 7Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="pulz2dbmv"/><path class="dhjq2c8mz"/></g>`,
		"fallback": "keyline-icons:cup-togo-two-tone",
	});
}

export default Component;
