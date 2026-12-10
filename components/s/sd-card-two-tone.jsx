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
		"content": `<style>.dabf6wrfb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7.8284C2 7.0328 2.3161 6.2697 2.8787 5.7071L6.7071 1.8787C7.2697 1.3161 8.0328 1 8.8284 1L19 1C20.6569 1 22 2.3431 22 4L22 20C22 21.6569 20.6569 23 19 23L5 23C3.3431 23 2 21.6569 2 20L2 7.8284Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rx7wigbwq {
  d: path("M3.5858 6.4142L7.4142 2.5858C7.7893 2.2107 8.298 2 8.8284 2L19 2C20.1046 2 21 2.8954 21 4L21 20C21 21.1046 20.1046 22 19 22L5 22C3.8954 22 3 21.1046 3 20L3 7.8284C3 7.298 3.2107 6.7893 3.5858 6.4142ZM9 7L9 11M13 7L13 11M17 7L17 11");
}
</style><g class="nrj6p8qat"><path class="dabf6wrfb"/><path class="rx7wigbwq"/></g>`,
		"fallback": "keyline-icons:sd-card-two-tone",
	});
}

export default Component;
