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
		"content": `<style>.kvm0-gylf {
  d: path("M11.126 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2c1.185 0 2.25.515 2.982 1.334");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="kvm0-gylf"/></g>`,
		"fallback": "coolicons:cloud-minus-corner-duocolor-sharp",
	});
}

export default Component;
