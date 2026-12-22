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
		"content": `<style>.a2hk6zbej {
  d: path("m11 10l-1 5l4-2l4 4m-8-2l-1 6m2-11h4l3-3m-7 3l-3 1l-2 3M18 3v18");
}

.aamb_ippd {
  stroke-opacity: 0.4;
  d: path("M11 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="aamb_ippd"/><path class="a2hk6zbej"/></g>`,
		"fallback": "coolicons:climbing-duocolor-round",
	});
}

export default Component;
