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

.s3ku5mbmh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17c-4 0-6-4.5-6-8a6 6 0 1 1 12 0c0 3.5-2 8-6 8m0-11a3 3 0 0 1 3 3m-3 8c0 2-2 2-2 4");
}

.ze7g3-ama {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 9a6 6 0 1 1 12 0c-.002 3.466-1.974 7.995-6 8c-4.026-.005-5.998-4.534-6-8");
}
</style><g class="ft5dv1b6b"><path class="ze7g3-ama"/><path class="s3ku5mbmh"/></g>`,
		"fallback": "coolicons:balloon-duotone-sharp",
	});
}

export default Component;
