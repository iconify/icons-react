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
		"content": `<style>.meks30bmo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 17L12 10C12 9.7239 11.7761 9.5 11.5 9.5L8.5 9.5L8.5 10C8.5 11.1046 7.6046 12 6.5 12L4 12C2.8954 12 2 11.1046 2 10L2 5C2 3.3431 3.3431 2 5 2L15 2C17.2092 2 19 3.7908 19 6L19 17Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p9xk-fbxo {
  fill: currentColor;
  d: path("M12 16L21 16C22.1046 16 23 16.8954 23 18L23 20C23 21.1046 22.1046 22 21 22L3 22C1.8954 22 1 21.1046 1 20L1 18C1 16.8954 1.8954 16 3 16Z");
  stroke: none;
}

.x3abvibmx {
  d: path("M5.25 11L5.25 13M18 6L22 6M22 3.5L22 8.5");
}
</style><g class="nrj6p8qat"><path class="meks30bmo"/><path class="p9xk-fbxo"/><path class="x3abvibmx"/></g>`,
		"fallback": "keyline-icons:sewing-machine-duotone",
	});
}

export default Component;
