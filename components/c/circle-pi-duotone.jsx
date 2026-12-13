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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x7mnfv21e {
  d: path("M7 8.5L17 8.5M10 8.5L10 15.5M14 8.5L14 14C14 14.8285 14.6716 15.5 15.5 15.5");
}

.yp036whdf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="yp036whdf"/><path class="x7mnfv21e"/></g>`,
		"fallback": "keyline-icons:circle-pi-duotone",
	});
}

export default Component;
