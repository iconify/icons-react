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
		"content": `<style>.b59nzd12w {
  d: path("m3 11l6.343-5.638a4 4 0 0 1 5.314 0L21 11m-2-1.778V17a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9.222m12-1.778V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x8v5cmweo {
  stroke-opacity: 0.4;
  d: path("M5 11h14m-9 10v-3a2 2 0 1 1 4 0v3");
}
</style><g class="nrj6p8qat"><path class="x8v5cmweo"/><path class="b59nzd12w"/></g>`,
		"fallback": "coolicons:cabin-alt-duocolor-round",
	});
}

export default Component;
