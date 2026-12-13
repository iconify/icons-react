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
		"content": `<style>.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.cs54-co6x {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.75 22.25L5.75 15.25L8.22 15.25C9.3411 15.25 10.25 16.1589 10.25 17.28C10.25 18.4011 9.3411 19.31 8.22 19.31L5.75 19.31M8.225 19.31L10.25 22.25M13.75 22.25L13.75 15.25L16.1 15.25C17.0665 15.25 17.85 16.0335 17.85 17C17.85 17.9665 17.0665 18.75 16.1 18.75L13.75 18.75M16.1 18.75L16.5 18.75C17.4665 18.75 18.25 19.5335 18.25 20.5C18.25 21.4665 17.4665 22.25 16.5 22.25L13.75 22.25");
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
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="cs54-co6x"/></g>`,
		"fallback": "keyline-icons:file-rb-two-tone",
	});
}

export default Component;
