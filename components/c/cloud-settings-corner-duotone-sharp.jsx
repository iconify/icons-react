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

.wdur6pbjt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.537 19H7A5 5 0 0 1 7 9c1.795-6.282 9.227-6.121 10.733-.24M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.wxo3w103j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17.733 8.76l-.936.24a4 4 0 0 0-3.02 1.62a1 1 0 0 1-.692.4a3.995 3.995 0 0 0-3.508 3.373l-.046 4.579V19H7A5 5 0 0 1 7 9c1.795-6.282 9.227-6.121 10.733-.24");
}
</style><g class="ft5dv1b6b"><path class="wxo3w103j"/><path class="wdur6pbjt"/></g>`,
		"fallback": "coolicons:cloud-settings-corner-duotone-sharp",
	});
}

export default Component;
