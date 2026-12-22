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

.hu3697boj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h6.535M19 11V5h-4M9 5V3h6v2M9 5v2h6V5m0 13h6m-3-3v6");
}

.osene65mq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.12c-2-.516-4.064.573-4.766 2.515a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H5V5h14Z");
}
</style><g class="ft5dv1b6b"><path class="osene65mq"/><path class="hu3697boj"/></g>`,
		"fallback": "coolicons:clipboard-plus-corner-duotone-sharp",
	});
}

export default Component;
