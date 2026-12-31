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
		"content": `<style>.e0qqljj1s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 16l4-4v7c0 .369.631.369 1 0l3-3M12 6V5c0-.369.631-.369 1 0l2 2a1.414 1.414 0 0 1 0 2M2 2l20 20");
}
</style><path class="e0qqljj1s"/>`,
		"fallback": "coolicons:bluetooth-off-duotone",
	});
}

export default Component;
