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

.jm__grg2s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l2.645 7.936a2 2 0 0 1-.368 1.922L13.289 20.4c-.674.8-1.904.8-2.578 0l-2.988-3.543a2 2 0 0 1-.368-1.922L10 7m0 0L8.447 3.894A.618.618 0 0 1 9 3h6c.46 0 .758.483.553.894L14 7Z");
}

.vzf8eybcy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m14 7l2.645 7.936a2 2 0 0 1-.368 1.922l-2.988 3.543a1.685 1.685 0 0 1-2.578 0l-2.988-3.543a2 2 0 0 1-.368-1.922L10 7L8.447 3.894A.62.62 0 0 1 9 3h6a.62.62 0 0 1 .553.894Z");
}
</style><g class="ft5dv1b6b"><path class="vzf8eybcy"/><path class="jm__grg2s"/></g>`,
		"fallback": "coolicons:tie-duotone-round",
	});
}

export default Component;
