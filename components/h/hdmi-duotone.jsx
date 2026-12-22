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
		"content": `<style>.b6h296bwk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 7h14a2 2 0 0 1 2 2v1.697a1 1 0 0 1-.168.555l-3.535 5.303a1 1 0 0 1-.832.445h-8.93c-.334 0-.646-.167-.832-.445l-3.535-5.303A1 1 0 0 1 3 10.697V9a2 2 0 0 1 2-2");
}

.ft5dv1b6b {
  fill: none;
}

.h79bg__vq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7h7a2 2 0 0 1 2 2v1.697a1 1 0 0 1-.168.555l-3.535 5.303a1 1 0 0 1-.832.445h-8.93a1 1 0 0 1-.832-.445l-3.535-5.303A1 1 0 0 1 3 10.697V9a2 2 0 0 1 2-2zm-4 4h8");
}
</style><g class="ft5dv1b6b"><path class="b6h296bwk"/><path class="h79bg__vq"/></g>`,
		"fallback": "coolicons:hdmi-duotone",
	});
}

export default Component;
