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
		"content": `<style>.n802joiny {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 4C1 2.3431 2.3431 1 4 1L7 1C8.6569 1 10 2.3431 10 4L10 7C10 7.9443 9.5554 8.8334 8.8 9.4L8.3388 9.7459C9.6049 12.3156 11.6844 14.3951 14.2541 15.6612L14.6 15.2C15.1666 14.4446 16.0557 14 17 14L20 14C21.6569 14 23 15.3431 23 17L23 20C23 21.6569 21.6569 23 20 23C9.5066 23 1 14.4934 1 4Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pkfaw1b_f {
  fill: currentColor;
  d: path("M18 5C18.5523 5 19 5.4477 19 6C19 6.5523 18.5523 7 18 7C17.4477 7 17 6.5523 17 6C17 5.4477 17.4477 5 18 5Z");
  stroke: none;
}

.qm3nreb9k {
  d: path("M18 2C20.2091 2 22 3.7909 22 6C22 8.2091 20.2091 10 18 10C15.7909 10 14 8.2091 14 6C14 3.7909 15.7909 2 18 2Z");
}
</style><g class="nrj6p8qat"><path class="n802joiny"/><path class="qm3nreb9k"/><path class="pkfaw1b_f"/></g>`,
		"fallback": "keyline-icons:phone-record-duotone",
	});
}

export default Component;
