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

.o2xdivylz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 6v4c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V6a1 1 0 0 1 1-1c2.738-.001 5.246-1.185 7.4-2.8a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1");
}

.rocare-wh {
  d: path("M21 6v4c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V6a1 1 0 0 1 1-1c2.738-.001 5.246-1.185 7.4-2.8a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1m-9-1.766c-2.083 1.45-4.451 2.505-7 2.723V10c.001 4.767 2.874 7.952 7 9.9c4.126-1.948 6.999-5.133 7-9.9V6.957c-2.549-.218-4.917-1.273-7-2.723");
}
</style><g class="cuyn6tgcc"><path class="o2xdivylz"/><path class="rocare-wh"/></g>`,
		"fallback": "coolicons:shield-bulk-sharp",
	});
}

export default Component;
