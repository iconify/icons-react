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

.ob5wazb0c {
  d: path("M15 18a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v1a1 1 0 0 1-2 0V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20h-1a1 1 0 0 1 0-2Zm-5-3v5a1 1 0 0 1-2 0v-2.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H4a1 1 0 0 1 0-2h5a1 1 0 0 1 1 1");
}

.saq-j9b-a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 20a1 1 0 0 1-.707-.293l-9-9A1 1 0 0 1 4 10V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 20Z");
}
</style><g class="cuyn6tgcc"><path class="saq-j9b-a"/><path class="ob5wazb0c"/></g>`,
		"fallback": "coolicons:external-link-alt-bulk-round",
	});
}

export default Component;
