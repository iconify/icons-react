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

.wnesfabzu {
  d: path("M19 16L19 22M16 19L19 22L22 19");
}

.ybigsjb1q {
  stroke-opacity: 0.4;
  d: path("M12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12M2 12L22 12M12 2C14.6667 5 16 8.5 16 12M12 2C9.3333 5 8 8.5 8 12C8 15.5 9.3333 19 12 22");
}
</style><g class="nrj6p8qat"><path class="ybigsjb1q"/><path class="wnesfabzu"/></g>`,
		"fallback": "keyline-icons:globe-arrow-down-duotone",
	});
}

export default Component;
