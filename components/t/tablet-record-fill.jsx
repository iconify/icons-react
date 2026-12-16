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
		"content": `<style>.k4be9-bpn {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M18 11C20.7614 11 23 13.2386 23 16C23 18.7614 20.7614 21 18 21C15.2386 21 13 18.7614 13 16C13 13.2386 15.2386 11 18 11ZM18 14.5C17.1716 14.5 16.5 15.1716 16.5 16C16.5 16.8284 17.1716 17.5 18 17.5C18.8284 17.5 19.5 16.8284 19.5 16C19.5 15.1716 18.8284 14.5 18 14.5ZM12 7C12.8284 7 13.5 7.6716 13.5 8.5C13.5 9.3284 12.8284 10 12 10C11.1716 10 10.5 9.3284 10.5 8.5C10.5 7.6716 11.1716 7 12 7Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.trv18jp-l {
  d: path("M10 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4L19 4C20.6569 4 22 5.3431 22 7L22 8");
}
</style><g class="nrj6p8qat"><path class="trv18jp-l"/><path clip-rule="evenodd" class="k4be9-bpn"/></g>`,
		"fallback": "keyline-icons:tablet-record-fill",
	});
}

export default Component;
