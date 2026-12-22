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

.k226yobrx {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m11 8.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414ZM7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2");
}

.kd5nvzbrw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m10 13.019V20a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.53a1 1 0 0 1 .866 1.499a3.04 3.04 0 0 0-.396 1.52");
}
</style><g class="cuyn6tgcc"><path class="kd5nvzbrw"/><path class="k226yobrx"/></g>`,
		"fallback": "coolicons:server-close-corner-bulk-sharp",
	});
}

export default Component;
