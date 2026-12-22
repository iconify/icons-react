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

.msagfbbao {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.537 17H7l-4 4V3h18v7.114M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}

.nbv3njbui {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9.577 14.393L9.551 17H7l-4 4V3h18v7.114h-.988l-.982-.567a4.005 4.005 0 0 0-5.253 1.073a1 1 0 0 1-.692.4a3.995 3.995 0 0 0-3.508 3.373");
}
</style><g class="ft5dv1b6b"><path class="nbv3njbui"/><path class="msagfbbao"/></g>`,
		"fallback": "coolicons:chat-settings-corner-duotone-sharp",
	});
}

export default Component;
