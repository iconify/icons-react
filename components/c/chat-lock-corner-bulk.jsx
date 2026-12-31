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

.ljt4mvgou {
  d: path("M15 16.267V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733M17 16h2a1 1 0 0 0-2 0");
}

.tqtqm5ojx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5.797a1 1 0 0 1-1.499.866A4.95 4.95 0 0 0 18.237 11a4.94 4.94 0 0 0-2.316.447a4.95 4.95 0 0 0-1.855 1.457a4.94 4.94 0 0 0-.981 2.144c-.031.16-.101.31-.203.437a3.96 3.96 0 0 0-.807 1.716a1 1 0 0 1-.98.799H8c-.478 0-.973.388-1.294.708l-1.999 1.999a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19");
}
</style><g class="cuyn6tgcc"><path class="tqtqm5ojx"/><path class="ljt4mvgou"/></g>`,
		"fallback": "coolicons:chat-lock-corner-bulk",
	});
}

export default Component;
