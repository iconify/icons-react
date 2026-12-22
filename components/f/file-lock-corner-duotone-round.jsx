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
		"content": `<style>.cy6p-acqb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.083M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4m-4 10a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}

.fn9g3ubyb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9h-2.3l-.165.348l-.007.016l-.01.021l-.184.39a1.48 1.48 0 0 1-.751.726a5.7 5.7 0 0 0-1.266.751l-.055.047a6.02 6.02 0 0 0-2.241 4.135c-.021.15-.063.298-.142.428a6 6 0 0 0-.796 4.175V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="fn9g3ubyb"/><path class="cy6p-acqb"/></g>`,
		"fallback": "coolicons:file-lock-corner-duotone-round",
	});
}

export default Component;
