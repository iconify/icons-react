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
		"content": `<style>.aq0z_fxwr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 3c1.972 1.689 4.342 2.999 7 3a1 1 0 0 1 1 1v3c-.003 5.351-3.324 8.92-8 11c-4.676-2.08-7.997-5.649-8-11V7a1 1 0 0 1 1-1c2.658-.001 5.028-1.311 7-3");
}

.ft5dv1b6b {
  fill: none;
}

.ytifnd5wf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q3.5 0 7-3m-2 7a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8a5 5 0 0 1 8 0");
}
</style><g class="ft5dv1b6b"><path class="aq0z_fxwr"/><path class="ytifnd5wf"/></g>`,
		"fallback": "coolicons:shield-user-duotone-round",
	});
}

export default Component;
