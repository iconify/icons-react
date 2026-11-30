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

.oe4w-jbvw {
  d: path("M2 12C2 9.2386 4.2386 7 7 7C9.7614 7 12 9.2386 12 12C12 14.7614 9.7614 17 7 17C4.2386 17 2 14.7614 2 12ZM12 12L22 12");
}

.z5f5noeyu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 12C13 15.3137 10.3137 18 7 18C3.6863 18 1 15.3137 1 12C1 8.6863 3.6863 6 7 6C10.3137 6 13 8.6863 13 12Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="z5f5noeyu"/><path class="oe4w-jbvw"/></g>`,
		"fallback": "keyline-icons:line-dot-left-horizontal-two-tone",
	});
}

export default Component;
