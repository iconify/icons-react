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
		"content": `<style>.cnd83cchw {
  d: path("M7 6C7 5.4477 7.4477 5 8 5L10 5C10.5523 5 11 5.4477 11 6L11 8C11 8.5523 10.5523 9 10 9L8 9C7.4477 9 7 8.5523 7 8ZM7 7L2.5 7M11 7L21.5 7M8.5995 9C7.8924 9.7071 5.5 11.5 3 19M9.2396 9C11.0284 9.8944 16 12.75 19 19");
}

.dn5ktrbff {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 4L10 4C11.1046 4 12 4.8954 12 6L12 8C12 9.1046 11.1046 10 10 10L8 10C6.8954 10 6 9.1046 6 8L6 6C6 4.8954 6.8954 4 8 4Z");
  stroke: none;
}

.m09--y8rn {
  fill: currentColor;
  d: path("M4 7C4 7.8284 3.3284 8.5 2.5 8.5C1.6716 8.5 1 7.8284 1 7C1 6.1716 1.6716 5.5 2.5 5.5C3.3284 5.5 4 6.1716 4 7ZM23 7C23 7.8284 22.3284 8.5 21.5 8.5C20.6716 8.5 20 7.8284 20 7C20 6.1716 20.6716 5.5 21.5 5.5C22.3284 5.5 23 6.1716 23 7Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dn5ktrbff"/><path class="cnd83cchw"/><path class="m09--y8rn"/></g>`,
		"fallback": "keyline-icons:tangent-two-tone",
	});
}

export default Component;
