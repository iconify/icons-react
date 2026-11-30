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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p8-e0eemf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20.7678 20.8878C20.0493 21.5767 19.0741 22 18 22L6 22C3.7908 22 2 20.2092 2 18L2 9L8.88 9ZM6.1249 6.2449L5.8229 7L2 7L2 6C2 4.9259 2.4233 3.9507 3.1122 3.2322ZM13.2426 9L22 9L22 15.3431C22 15.8954 21.5523 16.3431 21 16.3431C20.7239 16.3431 20.4739 16.2312 20.2929 16.0502ZM8.9101 4.6675L9.4285 3.3714L9.977 2L12 2L12.3229 2L12.0715 2.6286L10.5857 6.3431ZM14.477 2L16.8229 2L16.5715 2.6286L14.8229 7L12.4771 7L13.9285 3.3714ZM18.9333 2.1094C20.6923 2.5298 22 4.1121 22 6L22 7L16.9771 7L18.4285 3.3714Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="p8-e0eemf"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:clapperboard-off-duotone",
	});
}

export default Component;
