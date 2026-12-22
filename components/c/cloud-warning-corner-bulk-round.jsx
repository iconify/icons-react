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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.x4t5fpq0i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.241-.662.566-1.29.967-1.869c1.403-2.01 3.714-3.158 6.171-2.79a6 6 0 0 1 2.151.755c1.475.856 2.496 2.273 3.013 3.884c.307.96.438 1.969.438 2.975a1 1 0 0 1-1 1a2.993 2.993 0 0 0-3 3v4a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="x4t5fpq0i"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:cloud-warning-corner-bulk-round",
	});
}

export default Component;
