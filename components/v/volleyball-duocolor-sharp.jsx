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
		"content": `<style>.d99b5ib4p {
  stroke-opacity: 0.4;
  d: path("M12 12c-2.2-2.6-2.6-5.8-1.6-8.86M12 12c3.352-.605 6.323.648 8.473 3.044M12 12c-1.152 3.205-3.723 5.152-6.873 5.816m4.81-10.527c3.2.1 7.52-.067 10.52 1.633m-3.345 3.647c-1.687 2.721-3.703 6.546-6.675 8.294m-1.486-4.721c-1.513-2.821-3.818-6.479-3.845-9.927");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q_a5zcbnk {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0");
}
</style><g class="nrj6p8qat"><path class="d99b5ib4p"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:volleyball-duocolor-sharp",
	});
}

export default Component;
