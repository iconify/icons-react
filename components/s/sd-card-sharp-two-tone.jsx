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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ioknqacam {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7C2 6.7348 2.1054 6.4804 2.2929 6.2929L7.2929 1.2929C7.4804 1.1054 7.7348 1 8 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L3 23C2.4477 23 2 22.5523 2 22L2 7Z");
  stroke: none;
}

.zooii3bry {
  d: path("M3 7L8 2L21 2L21 22L3 22L3 7ZM9 6.25L9 12M13 6.25L13 12M17 6.25L17 12");
}
</style><g class="gp_8x1bzb"><path class="ioknqacam"/><path class="zooii3bry"/></g>`,
		"fallback": "keyline-icons:sd-card-sharp-two-tone",
	});
}

export default Component;
