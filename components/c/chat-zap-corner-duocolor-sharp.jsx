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
		"content": `<style>.lakz6olxx {
  d: path("M12 17H7l-4 4V3h18v8.128");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.snvsslg2b {
  stroke-opacity: 0.4;
  d: path("m19 15l-3 3h4l-3 3");
}
</style><g class="nrj6p8qat"><path class="snvsslg2b"/><path class="lakz6olxx"/></g>`,
		"fallback": "coolicons:chat-zap-corner-duocolor-sharp",
	});
}

export default Component;
