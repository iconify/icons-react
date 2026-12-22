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

.x2oj3k2mg {
  d: path("M21.214 15.893c-2.15 5.087-8.018 7.468-13.106 5.319S.637 13.195 2.786 8.107a9.9 9.9 0 0 1 2.143-3.178a9.9 9.9 0 0 1 3.178-2.143A9.9 9.9 0 0 1 12 2a1 1 0 0 1 0 2a7.9 7.9 0 0 0-3.114.628a8 8 0 0 0-2.543 1.715a8 8 0 0 0-2.194 7.194a7.99 7.99 0 0 0 4.737 5.835A8.005 8.005 0 0 0 20 12a1 1 0 0 1 2 0a9.9 9.9 0 0 1-.786 3.893");
}

.xijtwl6hc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.071 4.929A10 10 0 0 1 20.91 7.46a1 1 0 1 1-1.782.908a8 8 0 0 0-3.496-3.496a1 1 0 1 1 .908-1.782a10 10 0 0 1 2.531 1.839");
}
</style><g class="cuyn6tgcc"><path class="xijtwl6hc"/><path class="x2oj3k2mg"/></g>`,
		"fallback": "coolicons:spinner-track-bulk-sharp",
	});
}

export default Component;
