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

.mewa20b0i {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a1 1 0 0 0 1 1h1.586L14 5.414Zm3 11.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}

.q79zexzax {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v3.53a1 1 0 0 1-.501.867a3 3 0 0 0-.624.478l-1.293 1.293a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.168.168A1 1 0 0 1 12.336 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="q79zexzax"/><path class="mewa20b0i"/></g>`,
		"fallback": "coolicons:file-check-corner-bulk-round",
	});
}

export default Component;
