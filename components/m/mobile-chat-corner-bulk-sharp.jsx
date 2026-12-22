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
		"content": `<style>.at40nublx {
  d: path("m17.414 20l-1.707 1.707A1 1 0 0 1 14 21v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.lhn1q8bmn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h10a1 1 0 0 1 1 1v8.529a1 1 0 0 1-.501.866A3 3 0 0 0 12 15v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="lhn1q8bmn"/><path class="at40nublx"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-bulk-sharp",
	});
}

export default Component;
