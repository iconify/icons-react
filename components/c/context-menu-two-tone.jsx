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
		"content": `<style>.d0_rvdbar {
  d: path("M5.3636 10.7825L3.0152 3.4061C2.9379 3.1634 3.1688 2.9356 3.4104 3.0161L10.7865 5.4719C11.0599 5.5629 11.0736 5.9444 10.8075 6.0548L7.6567 7.362C7.5847 7.3919 7.5265 7.4475 7.4934 7.518L5.9447 10.8204C5.8239 11.0779 5.4499 11.0535 5.3636 10.7825ZM15 7H18C19.6569 7 21 8.3431 21 10V18C21 19.6569 19.6569 21 18 21H10C8.3431 21 7 19.6569 7 18V15M11 12L17 12M11 16L17 16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wv3ibufee {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.3636 10.7825L3.0152 3.4061C2.9379 3.1634 3.1688 2.9356 3.4104 3.0161L10.7865 5.4719C11.0599 5.5629 11.0736 5.9444 10.8075 6.0548L7.6567 7.362C7.5847 7.3919 7.5265 7.4475 7.4934 7.518L5.9447 10.8204C5.8239 11.0779 5.4499 11.0535 5.3636 10.7825Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="wv3ibufee"/><path class="d0_rvdbar"/></g>`,
		"fallback": "keyline-icons:context-menu-two-tone",
	});
}

export default Component;
