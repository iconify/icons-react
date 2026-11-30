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

.v2kdetbsy {
  stroke-opacity: 0.4;
  d: path("M7 7L2.5 7M11 7L21.5 7M8.5995 9C7.8924 9.7071 5.5 11.5 3 19M9.2396 9C11.0284 9.8944 16 12.75 19 19");
}

.vqr4v6b2c {
  fill: currentColor;
  d: path("M9 4L10 4C11.1046 4 12 4.8954 12 6L12 8C12 9.1046 11.1046 10 10 10L8 10C6.8954 10 6 9.1046 6 8L6 6C6 4.8954 6.8954 4 8 4ZM4 7C4 7.8284 3.3284 8.5 2.5 8.5C1.6716 8.5 1 7.8284 1 7C1 6.1716 1.6716 5.5 2.5 5.5C3.3284 5.5 4 6.1716 4 7ZM23 7C23 7.8284 22.3284 8.5 21.5 8.5C20.6716 8.5 20 7.8284 20 7C20 6.1716 20.6716 5.5 21.5 5.5C22.3284 5.5 23 6.1716 23 7Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="v2kdetbsy"/><path class="vqr4v6b2c"/></g>`,
		"fallback": "keyline-icons:tangent-duotone",
	});
}

export default Component;
