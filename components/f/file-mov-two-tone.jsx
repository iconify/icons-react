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

.m7vvy1bmy {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 22.25M12.519 15.25C13.6661 15.25 14.5959 16.1799 14.5959 17.3269L14.5959 20.1731C14.5959 21.3201 13.6661 22.25 12.519 22.25C11.3719 22.25 10.4421 21.3201 10.4421 20.1731L10.4421 17.3269C10.4421 16.1799 11.3719 15.25 12.519 15.25ZM18.0961 15.25L20.1731 22.25L22.25 15.25");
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
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="m7vvy1bmy"/></g>`,
		"fallback": "keyline-icons:file-mov-two-tone",
	});
}

export default Component;
