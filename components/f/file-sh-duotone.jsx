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
		"content": `<style>.fv95khbzf {
  d: path("M20 8L14 2M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8");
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

.v5gwtnb6c {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.25 16.533C9.913 15.717 9.012 15.25 8 15.25C6.763 15.25 5.75 16.067 5.75 17.117C5.75 19.567 10.25 17.933 10.25 20.383C10.25 21.433 9.238 22.25 8 22.25C6.987 22.25 6.088 21.783 5.75 20.967M13.75 15.25L13.75 22.25M18.25 15.25L18.25 22.25M13.75 18.75L18.25 18.75");
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="fv95khbzf"/><path class="v5gwtnb6c"/></g>`,
		"fallback": "keyline-icons:file-sh-duotone",
	});
}

export default Component;
