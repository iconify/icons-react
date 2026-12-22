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

.q4b5g4bac {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a1 1 0 0 0 1 1h1.586L14 5.414Zm1.707 14.707a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414ZM15.01 14a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm5.98 8a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}

.w-m_tibap {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1h-4a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="w-m_tibap"/><path class="q4b5g4bac"/></g>`,
		"fallback": "coolicons:file-percent-corner-bulk-round",
	});
}

export default Component;
