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

.x-d5t_gmw {
  stroke-opacity: 0.4;
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.yrtg51lnz {
  d: path("M5 18a2 2 0 0 1-2-2v-6a4 4 0 0 1 4-4h8c.613 0 1.387.774 2 2l2 4h1a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2M9 18h6M3 12h16m-7-6v6");
}
</style><g class="nrj6p8qat"><path class="x-d5t_gmw"/><path class="yrtg51lnz"/></g>`,
		"fallback": "coolicons:van-duocolor-round",
	});
}

export default Component;
