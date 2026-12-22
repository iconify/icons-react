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
		"content": `<style>.pub42y79s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20H3V4h18v6.343M3 8h18m-6 9h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><path class="pub42y79s"/>`,
		"fallback": "coolicons:window-lock-corner-sharp",
	});
}

export default Component;
