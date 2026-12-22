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

.takgg8onb {
  d: path("M6 20c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l5-5a.414.414 0 0 0 0-.586l-5-5a1.36 1.36 0 0 1-.382-1.186C4.072 4.572 5.102 4 6 4h6c1.039 0 1.992.578 2.707 1.293l5 5a2.414 2.414 0 0 1 0 3.414l-5 5C13.992 19.422 13.039 20 12 20Zm6-2c.468 0 .98-.395 1.293-.707l5-5a.414.414 0 0 0 0-.586l-5-5C12.98 6.395 12.468 6 12 6H6.414l4.293 4.293a2.414 2.414 0 0 1 0 3.414L6.414 18Z");
}

.y3f833b7d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 20H6c-.898 0-1.928-.572-2.089-1.521a1.34 1.34 0 0 1 .382-1.186l5-5a.414.414 0 0 0 0-.586l-5-5a1.36 1.36 0 0 1-.382-1.186C4.072 4.572 5.102 4 6 4h6c1.039 0 1.992.578 2.707 1.293l5 5a2.414 2.414 0 0 1 0 3.414l-5 5C13.992 19.422 13.039 20 12 20");
}
</style><g class="cuyn6tgcc"><path class="y3f833b7d"/><path class="takgg8onb"/></g>`,
		"fallback": "coolicons:arrow-badge-right-bulk-round",
	});
}

export default Component;
