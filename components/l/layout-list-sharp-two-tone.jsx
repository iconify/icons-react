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

.h9lg1sbvv {
  d: path("M3 3L9 3L9 9L3 9L3 3ZM3 15L9 15L9 21L3 21L3 15Z");
}

.kuomaqbwl {
  stroke-opacity: 0.4;
  d: path("M12 4L22 4M12 8L18 8M12 16L22 16M12 20L18 20");
}

.zf0f-9ono {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L9 2C9.5523 2 10 2.4477 10 3L10 9C10 9.5523 9.5523 10 9 10L3 10C2.4477 10 2 9.5523 2 9ZM2 15C2 14.4477 2.4477 14 3 14L9 14C9.5523 14 10 14.4477 10 15L10 21C10 21.5523 9.5523 22 9 22L3 22C2.4477 22 2 21.5523 2 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zf0f-9ono"/><path class="kuomaqbwl"/><path class="h9lg1sbvv"/></g>`,
		"fallback": "keyline-icons:layout-list-sharp-two-tone",
	});
}

export default Component;
