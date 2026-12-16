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
		"content": `<style>.hko31rbyv {
  stroke-opacity: 0.4;
  d: path("M2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2");
}

.l91tlt07r {
  fill: currentColor;
  d: path("M9 4L13 4C14.1046 4 15 4.8954 15 6L15 10C15 11.1046 14.1046 12 13 12L9 12C7.8954 12 7 11.1046 7 10L7 6C7 4.8954 7.8954 4 9 4ZM15.7991 15.1769L17.8787 13.0973C18.4413 12.5348 19.2043 12.2186 20 12.2186C21.6569 12.2186 23 13.5618 23 15.2186C23 16.0143 22.684 16.7774 22.1213 17.34L17.9621 21.4991C17.7978 21.6634 17.5971 21.7878 17.3754 21.8616L14.1938 22.9222C13.6089 23.1172 13.0289 22.9299 12.6588 22.5597C12.2887 22.1896 12.1016 21.6096 12.2965 21.0248L13.3571 17.8428C13.4309 17.622 13.5546 17.4214 13.7195 17.2565L15.7991 15.1769Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="hko31rbyv"/><path class="l91tlt07r"/></g>`,
		"fallback": "keyline-icons:vector-point-pen-duotone",
	});
}

export default Component;
