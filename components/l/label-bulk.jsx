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

.kz_i35d1e {
  d: path("M13 5c1.039 0 1.992.578 2.707 1.293l4 4a2.414 2.414 0 0 1 0 3.414l-4 4C14.992 18.422 14.039 19 13 19H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM6 7a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h7c.468 0 .98-.395 1.293-.707l4-4a.414.414 0 0 0 0-.586l-4-4C13.98 7.395 13.468 7 13 7Z");
}

.pgt9ogbac {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5h4c1.039 0 1.992.578 2.707 1.293l4 4a2.414 2.414 0 0 1 0 3.414l-4 4C14.992 18.422 14.039 19 13 19H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z");
}
</style><g class="cuyn6tgcc"><path class="pgt9ogbac"/><path class="kz_i35d1e"/></g>`,
		"fallback": "coolicons:label-bulk",
	});
}

export default Component;
