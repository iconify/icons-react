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

.h7nbu90xu {
  d: path("M19 10.5L19 2L5 2L5 22L9 22M9.5 6L14.5 6M12 17L19 17L19 22L12 22L12 17ZM13.5 17L13.5 15C13.5 13.8954 14.3954 13 15.5 13C16.6046 13 17.5 13.8954 17.5 15L17.5 17");
}

.wtai3bpoq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 17C11 16.4477 11.4477 16 12 16L19 16C19.5523 16 20 16.4477 20 17L20 22C20 22.5523 19.5523 23 19 23L12 23C11.4477 23 11 22.5523 11 22L11 17Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="wtai3bpoq"/><path class="h7nbu90xu"/></g>`,
		"fallback": "keyline-icons:smartphone-lock-sharp-two-tone",
	});
}

export default Component;
