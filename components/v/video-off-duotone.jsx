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

.vqt8asblv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M17.5155 17.6355C16.9803 18.457 16.0536 19 15 19L4 19C2.3431 19 1 17.6569 1 16L1 8C1 6.3431 2.3431 5 4 5L4.88 5ZM20.7382 16.4956L10.9498 6.7071C10.7688 6.5262 10.6569 6.2762 10.6569 6C10.6569 5.4477 11.1046 5 11.6569 5L15 5C16.6569 5 18 6.3431 18 8L18 8.3818L20.1055 7.3291C21.435 6.6646 22.9996 7.6318 23 9.1182L23 14.8828C22.9997 15.714 22.5103 16.3826 21.8463 16.6943C21.7217 16.7501 21.5834 16.7812 21.4379 16.7812C21.1655 16.7812 20.9186 16.6723 20.7382 16.4956Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="vqt8asblv"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:video-off-duotone",
	});
}

export default Component;
