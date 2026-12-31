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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tfeu2wbju {
  d: path("M12 17H4v-2c0-1 1-1 1-2v-3a7 7 0 0 1 14 0v3c0 1 1 1 1 2v2zm-3 0v1a3 3 0 0 0 6 0v-1");
}

.wuj_29bhz {
  stroke-opacity: 0.4;
  d: path("M10 8h4l-4 6h4");
}
</style><g class="nrj6p8qat"><path class="wuj_29bhz"/><path class="tfeu2wbju"/></g>`,
		"fallback": "coolicons:bell-snooze-duocolor-sharp",
	});
}

export default Component;
