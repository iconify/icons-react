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
		"content": `<style>.a58umj94u {
  d: path("M12 14a1 1 0 0 1-1 1H5a1 1 0 0 1 0-2h5V8a1 1 0 0 1 2 0Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.iwr1ojbvl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12v-2a3 3 0 0 1 3-3h5.764l7.789-3.894c.356-.181.75-.274 1.149-.273C20.924 2.836 22 3.735 22 5v12c0 1.265-1.076 2.164-2.298 2.167a2.5 2.5 0 0 1-1.149-.273L10.764 15H10v4a3 3 0 1 1-6 0v-4.171A3 3 0 0 1 2 12");
}
</style><g class="cuyn6tgcc"><path class="iwr1ojbvl"/><path class="a58umj94u"/></g>`,
		"fallback": "coolicons:megaphone-bulk",
	});
}

export default Component;
