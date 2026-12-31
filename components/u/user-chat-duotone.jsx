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

.ksskcobhe {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0M3 21c0-2.21 2.239-4 5-4s5 1.79 5 4m4-12h-1l-2 2V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z");
}

.lxxjhx8il {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 9h-4l-2 2V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1M5 11a3 3 0 1 1 6 0a3 3 0 0 1-6 0M3 21c0-2.209 2.239-4 5-4s5 1.791 5 4Z");
}
</style><g class="ft5dv1b6b"><path class="lxxjhx8il"/><path class="ksskcobhe"/></g>`,
		"fallback": "coolicons:user-chat-duotone",
	});
}

export default Component;
