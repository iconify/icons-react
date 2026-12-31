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

.h6bp6yb6y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-1 9a3 3 0 0 1 6 0m7-9a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-1 9a3 3 0 0 1 6 0M12 7H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1l-2 3z");
}

.ye89xobbn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 7H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1l-2 3Zm-8 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 4 12m12 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 16 12M3 21a3 3 0 1 1 6 0Zm12 0a3 3 0 1 1 6 0Z");
}
</style><g class="ft5dv1b6b"><path class="ye89xobbn"/><path class="h6bp6yb6y"/></g>`,
		"fallback": "coolicons:users-chat-duotone",
	});
}

export default Component;
