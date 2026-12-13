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
		"content": `<style>.d2utel7nh {
  stroke-opacity: 0.4;
  d: path("M3 21L3 17C3 14.2386 5.2386 12 8 12L8.4142 12M15.5858 12L16 12C18.7614 12 21 9.7614 21 7L21 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p_-9rjb4z {
  fill: currentColor;
  d: path("M14.7071 9.2929L16 10.5858C16.781 11.3668 16.781 12.6332 16 13.4142L13.4142 16C12.6332 16.781 11.3668 16.781 10.5858 16L8 13.4142C7.219 12.6332 7.219 11.3668 8 10.5858L10.5858 8C11.3668 7.219 12.6332 7.219 13.4142 8L14.7071 9.2929Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="d2utel7nh"/><path class="p_-9rjb4z"/></g>`,
		"fallback": "keyline-icons:bezier-curve-duotone",
	});
}

export default Component;
