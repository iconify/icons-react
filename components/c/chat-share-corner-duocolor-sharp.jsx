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
		"content": `<style>.kfvf8rafh {
  stroke-opacity: 0.4;
  d: path("M17 15h4v4m0-4l-6 6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qae30qm5t {
  d: path("M11.784 17H7l-4 4V3h18v8");
}
</style><g class="nrj6p8qat"><path class="kfvf8rafh"/><path class="qae30qm5t"/></g>`,
		"fallback": "coolicons:chat-share-corner-duocolor-sharp",
	});
}

export default Component;
