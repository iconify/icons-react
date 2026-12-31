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

.rrvlyeb3e {
  d: path("m14 7l2.645 7.936a2 2 0 0 1-.368 1.922L13.289 20.4c-.674.8-1.904.8-2.578 0l-2.988-3.543a2 2 0 0 1-.368-1.922L10 7");
}

.s16ypvbkx {
  stroke-opacity: 0.4;
  d: path("M10 7L8.447 3.894A.618.618 0 0 1 9 3h6c.46 0 .758.483.553.894L14 7Z");
}
</style><g class="nrj6p8qat"><path class="s16ypvbkx"/><path class="rrvlyeb3e"/></g>`,
		"fallback": "coolicons:tie-duocolor-round",
	});
}

export default Component;
