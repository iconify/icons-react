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

.gps9qqb9h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 12v6c0 .898-.572 1.928-1.521 2.089a1.34 1.34 0 0 1-1.186-.382l-5-5a.414.414 0 0 0-.586 0l-5 5a1.36 1.36 0 0 1-1.186.382C4.572 19.928 4 18.898 4 18v-6c0-1.039.578-1.992 1.293-2.707l5-5a2.414 2.414 0 0 1 3.414 0l5 5C19.422 10.008 20 10.961 20 12");
}

.n4c40tb5o {
  d: path("M20 18c0 .898-.572 1.928-1.521 2.089a1.34 1.34 0 0 1-1.186-.382l-5-5a.414.414 0 0 0-.586 0l-5 5a1.36 1.36 0 0 1-1.186.382C4.572 19.928 4 18.898 4 18v-6c0-1.039.578-1.992 1.293-2.707l5-5a2.414 2.414 0 0 1 3.414 0l5 5C19.422 10.008 20 10.961 20 12Zm-2-6c0-.468-.395-.98-.707-1.293l-5-5a.414.414 0 0 0-.586 0l-5 5C6.395 11.02 6 11.532 6 12v5.586l4.293-4.293a2.414 2.414 0 0 1 3.414 0L18 17.586Z");
}
</style><g class="cuyn6tgcc"><path class="gps9qqb9h"/><path class="n4c40tb5o"/></g>`,
		"fallback": "coolicons:arrow-badge-up-bulk-round",
	});
}

export default Component;
