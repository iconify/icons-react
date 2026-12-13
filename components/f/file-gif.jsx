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

.dk1q501ta {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8.249 16.188C7.8248 15.4529 6.9598 15.0944 6.14 15.314C5.3202 15.5335 4.7501 16.2763 4.75 17.125L4.75 20.375C4.75 21.4105 5.5895 22.25 6.625 22.25C7.6605 22.25 8.5 21.4105 8.5 20.375L8.5 19.1L7.35 19.1M12 15.25L12 22.25M19.25 15.25L15.5 15.25L15.5 22.25M15.5 18.75L18.5 18.75");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="dk1q501ta"/></g>`,
		"fallback": "keyline-icons:file-gif",
	});
}

export default Component;
