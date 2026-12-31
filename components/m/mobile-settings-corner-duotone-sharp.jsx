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
		"content": `<style>.c95zj-6oz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 10.114h-.98l-.02.005l-1.634 2.429a4 4 0 0 0-.789 1.845l-.046 4.579V19c-.001.347.044.693.133 1.029V21H3V3h10Z");
}

.ft5dv1b6b {
  fill: none;
}

.kmtzmwboa {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.664 21H3V3h10v7.114M14 17a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-3v-1m2.598 2.5l.866-.5m-.866 3.5l.866.5M17 20v1m-2.598-2.5l-.866.5m.866-3.5l-.866-.5");
}
</style><g class="ft5dv1b6b"><path class="c95zj-6oz"/><path class="kmtzmwboa"/></g>`,
		"fallback": "coolicons:mobile-settings-corner-duotone-sharp",
	});
}

export default Component;
