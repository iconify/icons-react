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

.tqwy6lbqx {
  stroke-opacity: 0.4;
  d: path("M4 7L4 2L10.5 2M20 8L14 2L14 8ZM11 22L4 22L4 17M4 14.5L4 9.5");
}

.zhydt8bsg {
  d: path("M13.7071 18.7071L16 21L20.2929 16.7071");
}
</style><g class="gp_8x1bzb"><path class="tqwy6lbqx"/><path class="zhydt8bsg"/></g>`,
		"fallback": "keyline-icons:file-dashed-check-sharp-two-tone",
	});
}

export default Component;
