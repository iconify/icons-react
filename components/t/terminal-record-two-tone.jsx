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
		"content": `<style>.a4n39ubhf {
  fill: currentColor;
  d: path("M18 8C18.5523 8 19 8.4477 19 9C19 9.5523 18.5523 10 18 10C17.4477 10 17 9.5523 17 9C17 8.4477 17.4477 8 18 8Z");
  stroke: none;
}

.m1l-00bfv {
  d: path("M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19M18 5C20.2091 5 22 6.7909 22 9C22 11.2091 20.2091 13 18 13C15.7909 13 14 11.2091 14 9C14 6.7909 15.7909 5 18 5Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sfsro-b5d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 4C20.7614 4 23 6.2386 23 9C23 11.7614 20.7614 14 18 14C15.2386 14 13 11.7614 13 9C13 6.2386 15.2386 4 18 4Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="sfsro-b5d"/><path class="m1l-00bfv"/><path class="a4n39ubhf"/></g>`,
		"fallback": "keyline-icons:terminal-record-two-tone",
	});
}

export default Component;
