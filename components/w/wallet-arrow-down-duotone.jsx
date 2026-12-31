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

.rlbz3hcfu {
  d: path("M6 15L6 21M3 18L6 21L9 18");
}

.tolzech9e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 21L12 15C12 13.3431 10.6569 12 9 12L3 12C2.4477 12 2 11.5523 2 11L2 5C2 3.3431 3.3431 2 5 2L15 2C17.2091 2 19 3.7909 19 6L19 6.127C20.7661 6.583 22 8.176 22 10L22 18C22 20.2091 20.2091 22 18 22L13 22C12.4477 22 12 21.5523 12 21Z");
  stroke: none;
}

.ubyoyybmo {
  fill: currentColor;
  d: path("M5 4C4.4477 4 4 4.4477 4 5C4 5.5523 4.4477 6 5 6L17 6C17 4.8954 16.1046 4 15 4ZM18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L20 16L20 12Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="tolzech9e"/><path class="ubyoyybmo"/><path class="rlbz3hcfu"/></g>`,
		"fallback": "keyline-icons:wallet-arrow-down-duotone",
	});
}

export default Component;
