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

.h3y0a3tcd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6h-4.7l-.131.517l-.113.451a1.5 1.5 0 0 1-1.197 1.084a4 4 0 0 0-.728.195l-.058.025a4 4 0 0 0-2.496 3.12l-.046 4.58V19c-.001.347.044.693.133 1.028V21H5V3Zm0 5h4l-4-4Z");
}

.yuc2vcbfz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h4.664M13 3l6 6m-6-6v6h6m-5 8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}
</style><g class="ft5dv1b6b"><path class="h3y0a3tcd"/><path class="yuc2vcbfz"/></g>`,
		"fallback": "coolicons:file-settings-corner-duotone-sharp",
	});
}

export default Component;
