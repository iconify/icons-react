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

.ui05xmbis {
  stroke-opacity: 0.4;
  d: path("M4 15a17 17 0 0 1 16 0c.61.33 1 1.01 1 1.73V18a2.006 2.006 0 0 1-3.06 1.7a11.23 11.23 0 0 0-11.88 0A2.006 2.006 0 0 1 3 18v-1.27c0-.72.39-1.4 1-1.73");
}

.xaho6ippa {
  d: path("M4 15v-1a8 8 0 1 1 16 0v1M12 4v2");
}
</style><g class="nrj6p8qat"><path class="ui05xmbis"/><path class="xaho6ippa"/></g>`,
		"fallback": "coolicons:cap-duocolor-round",
	});
}

export default Component;
