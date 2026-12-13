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
		"content": `<style>.a1wp8wbrb {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 15.2491L1.75 22.2491M5.3346 15.2491L5.3346 22.2491M1.75 18.7491L5.3346 18.7491M11.7358 15.2491L8.9193 15.2491L8.9193 22.2491L11.7358 22.2491M8.9193 18.7491L11.1725 18.7491M15.3204 15.2491L15.3204 22.2491M22.25 16.1241C21.8446 15.4377 21.0174 15.1029 20.2335 15.308C19.4496 15.513 18.9047 16.2068 18.905 16.9991L18.905 20.4991C18.9047 21.2915 19.4496 21.9853 20.2335 22.1903C21.0174 22.3954 21.8446 22.0606 22.25 21.3741");
}

.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="a1wp8wbrb"/></g>`,
		"fallback": "keyline-icons:file-heic-two-tone",
	});
}

export default Component;
