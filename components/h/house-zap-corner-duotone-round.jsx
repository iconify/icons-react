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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.khryybbwv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 17v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4 4 0 0 1 1.217 1.927l-.936.268a3.98 3.98 0 0 0-2.747 1.168l-3 3a4.01 4.01 0 0 0-.945 4.165l.314.942V21H8a4 4 0 0 1-4-4");
}

.nn2r5gbcn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.537 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5a4.04 4.04 0 0 1 1.217 1.927M19 15l-3 3h4l-3 3");
}
</style><g class="ft5dv1b6b"><path class="khryybbwv"/><path class="nn2r5gbcn"/></g>`,
		"fallback": "coolicons:house-zap-corner-duotone-round",
	});
}

export default Component;
