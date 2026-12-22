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

.qvcpzubvw {
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}

.uo2acmbll {
  stroke-opacity: 0.4;
  d: path("M15 13a2.828 2.828 0 1 0 0 4m-6-2h3");
}
</style><g class="nrj6p8qat"><path class="uo2acmbll"/><path class="qvcpzubvw"/></g>`,
		"fallback": "coolicons:file-currency-euro-duocolor",
	});
}

export default Component;
