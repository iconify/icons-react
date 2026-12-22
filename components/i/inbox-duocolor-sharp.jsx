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
		"content": `<style>.bn9jzxb_y {
  d: path("m3 12l3-8h12l3 8v8H3z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yzj554byg {
  stroke-opacity: 0.4;
  d: path("M3 12h5l2 2h4l2-2h5");
}
</style><g class="nrj6p8qat"><path class="yzj554byg"/><path class="bn9jzxb_y"/></g>`,
		"fallback": "coolicons:inbox-duocolor-sharp",
	});
}

export default Component;
