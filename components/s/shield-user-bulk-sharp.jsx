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

.orsxvi4bz {
  d: path("M9.236 8.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414m-1.976 4.926A5.9 5.9 0 0 1 12 15a5.9 5.9 0 0 1 2.683.633A5.9 5.9 0 0 1 16.8 17.4a1 1 0 0 1-1.6 1.2a3.95 3.95 0 0 0-1.411-1.178A3.96 3.96 0 0 0 12 17a3.96 3.96 0 0 0-1.789.422c-.556.276-1.04.68-1.411 1.178a1 1 0 0 1-1.6-1.2a5.9 5.9 0 0 1 2.117-1.767");
}
</style><g class="cuyn6tgcc"><path class="o2xdivylz"/><path class="orsxvi4bz"/></g>`,
		"fallback": "coolicons:shield-user-bulk-sharp",
	});
}

export default Component;
