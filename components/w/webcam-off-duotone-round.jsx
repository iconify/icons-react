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

.ljicd8d5f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.062 3.062a7 7 0 0 1 7.876 7.876ZM16.95 14.95a7 7 0 0 1-9.9-9.9Z");
}

.yc_9azbie {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.05 5.05a7 7 0 0 0 9.9 9.9m1.988-4.012q.061-.46.062-.938a7 7 0 0 0-7.938-6.938M9.88 7.88a3 3 0 0 0 4.243 4.243M12 17v4m-4 0h8M4 2l18 18");
}
</style><g class="ft5dv1b6b"><path class="ljicd8d5f"/><path class="yc_9azbie"/></g>`,
		"fallback": "coolicons:webcam-off-duotone-round",
	});
}

export default Component;
