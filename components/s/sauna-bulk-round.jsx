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

.nk_m8n1as {
  d: path("M6 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 6 5m4.555 6.168a1 1 0 0 1-1.11 1.664l-1.974-1.316L6.477 14H13a1 1 0 0 1 .949.684l2 6a1.001 1.001 0 0 1-1.898.632L12.279 16H5a1 1 0 0 1-.928-1.371l2-5a1 1 0 0 1 .095-.183l.001-.001a1 1 0 0 1 1.387-.277ZM3 18h7a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}

.zw1n9ac1c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.667 8.5c-.001-.319-.212-.608-.414-.836c-.539-.606-.919-1.339-.92-2.164c.001-.825.381-1.558.92-2.164a.999.999 0 1 1 1.494 1.328c-.202.228-.413.517-.414.836c.001.319.212.608.414.836c.539.606.919 1.339.92 2.164c-.001.825-.381 1.558-.92 2.164a.999.999 0 1 1-1.494-1.328c.202-.228.413-.517.414-.836m5 0c-.001-.319-.212-.608-.414-.836c-.539-.606-.919-1.339-.92-2.164c.001-.825.381-1.558.92-2.164a.999.999 0 1 1 1.494 1.328c-.202.228-.413.517-.414.836c.001.319.212.608.414.836c.539.606.919 1.339.92 2.164c-.001.825-.381 1.558-.92 2.164a1 1 0 1 1-1.494-1.328c.202-.228.413-.517.414-.836");
}
</style><g class="cuyn6tgcc"><path class="zw1n9ac1c"/><path class="nk_m8n1as"/></g>`,
		"fallback": "coolicons:sauna-bulk-round",
	});
}

export default Component;
