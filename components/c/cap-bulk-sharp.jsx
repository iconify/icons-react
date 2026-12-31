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

.r8pkobb2p {
  d: path("M13 6a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0Zm9 9.58V20a1.002 1.002 0 0 1-1.424.906A20.2 20.2 0 0 0 12 19a20.2 20.2 0 0 0-8.576 1.906A1.002 1.002 0 0 1 2 20v-4.42c0-.342.175-.66.463-.844A17.95 17.95 0 0 1 12 12a18 18 0 0 1 9.537 2.736c.288.184.463.502.463.844m-18 .563v2.344a22.26 22.26 0 0 1 16 0v-2.344a16 16 0 0 0-15.529-.261l-.003.002q-.237.124-.468.259");
}

.uukkszb6j {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 15.28V14a9 9 0 0 1 9-9a9 9 0 0 1 9 9v1.28l.814 1.139A1 1 0 0 1 22 17v3a1.002 1.002 0 0 1-1.424.906A20.2 20.2 0 0 0 12 19a20.2 20.2 0 0 0-8.576 1.906A1.002 1.002 0 0 1 2 20v-3a1 1 0 0 1 .186-.581Z");
}
</style><g class="cuyn6tgcc"><path class="uukkszb6j"/><path class="r8pkobb2p"/></g>`,
		"fallback": "coolicons:cap-bulk-sharp",
	});
}

export default Component;
