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
		"content": `<style>.dwqu1jbwy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.151 10H6a3 3 0 1 1 0-6h12a3.002 3.002 0 0 1 .151 6m-7.074 10H6a3 3 0 1 1 0-6h6.083v.971a6 6 0 0 0-.061.462a1.1 1.1 0 0 1-.143.429A6 6 0 0 0 11.077 20");
}

.ft5dv1b6b {
  fill: none;
}

.jd3u7pbrf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-1 16H6a3 3 0 1 1 0-6h6.083M7 7zm0 10zm8 2a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="dwqu1jbwy"/><path class="jd3u7pbrf"/></g>`,
		"fallback": "coolicons:server-lock-corner-duotone-round",
	});
}

export default Component;
