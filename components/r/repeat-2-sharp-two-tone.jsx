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

.qhrmfdpgh {
  d: path("M21.2929 17.7071L18 21L14.7071 17.7071M18 21L18 6L12 6");
}

.tw4_h2b8v {
  stroke-opacity: 0.4;
  d: path("M2.7071 6.2929L6 3L9.2929 6.2929M6 3L6 18L12 18");
}
</style><g class="gp_8x1bzb"><path class="tw4_h2b8v"/><path class="qhrmfdpgh"/></g>`,
		"fallback": "keyline-icons:repeat-2-sharp-two-tone",
	});
}

export default Component;
