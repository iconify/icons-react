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

.d2jwkabhm {
  d: path("M20 12c0 1.039-.578 1.992-1.293 2.707l-5 5a2.414 2.414 0 0 1-3.414 0l-5-5C4.578 13.992 4 13.039 4 12V6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l5 5a.414.414 0 0 0 .586 0l5-5a1.36 1.36 0 0 1 1.186-.382C19.428 4.072 20 5.102 20 6Zm-2-5.586l-4.293 4.293a2.414 2.414 0 0 1-3.414 0L6 6.414V12c0 .468.395.98.707 1.293l5 5a.414.414 0 0 0 .586 0l5-5c.312-.313.707-.825.707-1.293Z");
}

.lqh9kfb6o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 6v6c0 1.039-.578 1.992-1.293 2.707l-5 5a2.414 2.414 0 0 1-3.414 0l-5-5C4.578 13.992 4 13.039 4 12V6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l5 5a.414.414 0 0 0 .586 0l5-5a1.36 1.36 0 0 1 1.186-.382C19.428 4.072 20 5.102 20 6");
}
</style><g class="cuyn6tgcc"><path class="lqh9kfb6o"/><path class="d2jwkabhm"/></g>`,
		"fallback": "coolicons:arrow-badge-down-bulk-round",
	});
}

export default Component;
