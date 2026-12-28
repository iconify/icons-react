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
		"content": `<style>.ie4ydxh1d {
  d: path("M12 2L12 5M7 10C7 7.2386 9.2386 5 12 5C14.7614 5 17 7.2386 17 10M5 10L19 10M7 10L7 22M17 10L17 22M4 22L20 22M7 15.5L3 15.5M3 14L3 17M17 15.5L21 15.5M21 14L21 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qym9mac4z {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ie4ydxh1d"/><path clip-rule="evenodd" class="qym9mac4z"/></g>`,
		"fallback": "keyline-icons:fire-hydrant",
	});
}

export default Component;
