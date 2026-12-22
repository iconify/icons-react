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

.pkld_fqru {
  stroke-opacity: 0.4;
  d: path("M14 21v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}

.t3hlk2bmr {
  d: path("M10 17H9c-1.281 0-2.36.36-3 1l-1 1c-.738.738-2-.524-2-2V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3.535");
}
</style><g class="nrj6p8qat"><path class="pkld_fqru"/><path class="t3hlk2bmr"/></g>`,
		"fallback": "coolicons:chat-edit-corner-duocolor-round",
	});
}

export default Component;
