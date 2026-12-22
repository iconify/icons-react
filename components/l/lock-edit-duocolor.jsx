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
		"content": `<style>.k_kq86buo {
  stroke-opacity: 0.4;
  d: path("M9 18v-2l3.293-3.293a1 1 0 0 1 1.414 0l.586.586a1 1 0 0 1 0 1.414L11 18z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v_hhlyzfc {
  d: path("M4 11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm4-2V7a4 4 0 1 1 8 0v2");
}
</style><g class="nrj6p8qat"><path class="k_kq86buo"/><path class="v_hhlyzfc"/></g>`,
		"fallback": "coolicons:lock-edit-duocolor",
	});
}

export default Component;
