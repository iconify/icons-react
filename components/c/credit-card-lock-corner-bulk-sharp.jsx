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
		"content": `<style>.am7xfyb_o {
  d: path("M3 8h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m18 8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0M7 14h4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m12 2a1 1 0 0 0-2 0Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.kwqubeb7i {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 4h18a1 1 0 0 1 1 1v4a2 2 0 0 1-2 2h-2a5 5 0 0 0-4.724 3.344c-.056.16-.152.302-.278.415A3 3 0 0 0 12 17v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="kwqubeb7i"/><path class="am7xfyb_o"/></g>`,
		"fallback": "coolicons:credit-card-lock-corner-bulk-sharp",
	});
}

export default Component;
