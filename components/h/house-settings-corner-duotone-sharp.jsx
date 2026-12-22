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
		"content": `<style>.ebdto9bek {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.363 9.011a4.01 4.01 0 0 0-3.585 1.609a1 1 0 0 1-.692.4a3.995 3.995 0 0 0-3.509 3.373l-.046 4.579V19c-.001.347.044.693.133 1.028V21H4V10l8-7l6.016 5.264Z");
}

.f_q_eubpg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.664 21H4V10l8-7l6.016 5.264M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="ebdto9bek"/><path class="f_q_eubpg"/></g>`,
		"fallback": "coolicons:house-settings-corner-duotone-sharp",
	});
}

export default Component;
