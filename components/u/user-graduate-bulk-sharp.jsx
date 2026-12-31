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

.ep_x1bbyp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 9V7.5a1 1 0 0 1 1.351-.936L12 7.932l3.649-1.368A1 1 0 0 1 17 7.5V9A5 5 0 0 1 7 9m13 13H4a1 1 0 0 1-1-1c0-.829.336-1.577.865-2.203c.552-.651 1.272-1.14 2.031-1.52C7.741 16.355 9.953 16 12 16s4.259.355 6.104 1.277c.759.38 1.479.869 2.031 1.52c.529.626.865 1.374.865 2.203a1 1 0 0 1-1 1");
}

.yjh3tcczc {
  d: path("m3.649 5.064l8-3a1 1 0 0 1 .702 0l8 3A1 1 0 0 1 21 6v5a1 1 0 0 1-2 0V7.443l-6.649 2.493a1 1 0 0 1-.702 0l-8-3a1 1 0 0 1 0-1.872");
}
</style><g class="cuyn6tgcc"><path class="ep_x1bbyp"/><path class="yjh3tcczc"/></g>`,
		"fallback": "coolicons:user-graduate-bulk-sharp",
	});
}

export default Component;
