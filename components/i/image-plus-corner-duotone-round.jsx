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

.qxdfq-9yb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 7v4.535h-.988a4.013 4.013 0 0 0-5.778 2.1a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}

.yzc7dnbjg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.535M3 16l3-3a2.83 2.83 0 0 1 4 0l2 2q.072.072.152.132M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 10h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="qxdfq-9yb"/><path class="yzc7dnbjg"/></g>`,
		"fallback": "coolicons:image-plus-corner-duotone-round",
	});
}

export default Component;
