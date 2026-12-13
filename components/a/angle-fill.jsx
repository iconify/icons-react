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

.vrn9obbdw {
  d: path("M21 21L4.0013 21C3.2579 21 2.7744 20.2177 3.1069 19.5528L11.3832 3");
}

.z5lb0gdkv {
  fill: currentColor;
  d: path("M4.0013 21C3.2579 21 2.7744 20.2177 3.1069 19.5528L6.8554 12.056C10.2432 13.7499 12.3832 17.2123 12.3832 21Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="z5lb0gdkv"/><path class="vrn9obbdw"/></g>`,
		"fallback": "keyline-icons:angle-fill",
	});
}

export default Component;
