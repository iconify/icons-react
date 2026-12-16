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
		"content": `<style>.bo5hwhbmr {
  d: path("M2 7L10 7M6 3L11 3M6 11L11 11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o-5s_hwti {
  stroke-opacity: 0.4;
  d: path("M2 19L22 19");
}

.p7mexkb6w {
  fill: currentColor;
  d: path("M7 16C8.6569 16 10 17.3431 10 19C10 20.6569 8.6569 22 7 22C5.3431 22 4 20.6569 4 19C4 17.3431 5.3431 16 7 16Z");
  stroke: none;
}

.r0s18-97z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="r0s18-97z"/><path class="o-5s_hwti"/><path class="bo5hwhbmr"/><path class="p7mexkb6w"/></g>`,
		"fallback": "keyline-icons:reduce-motion-duotone",
	});
}

export default Component;
