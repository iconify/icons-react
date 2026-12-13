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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ryk1xfb4t {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.5829 16.533C6.2959 15.717 5.5289 15.25 4.667 15.25C3.612 15.25 2.75 16.067 2.75 17.117C2.75 19.567 6.5829 17.933 6.5829 20.383C6.5829 21.433 5.7209 22.25 4.667 22.25C3.804 22.25 3.038 21.783 2.75 20.967M11.9995 15.25C13.058 15.25 13.9161 16.1081 13.9161 17.1667L13.9161 20.3333C13.9161 21.3919 13.058 22.25 11.9995 22.25C10.941 22.25 10.0829 21.3919 10.0829 20.3333L10.0829 17.1667C10.0829 16.1081 10.941 15.25 11.9995 15.25ZM12.3828 20.15L13.9161 22.25M17.4167 15.25L17.4167 22.25L21.25 22.25");
}

.tjm-92bea {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tjm-92bea"/><path class="a8tf071ib"/><path class="ryk1xfb4t"/></g>`,
		"fallback": "keyline-icons:file-sql-two-tone",
	});
}

export default Component;
