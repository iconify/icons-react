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
		"content": `<style>.x6cyjmb3e {
  fill: currentColor;
  d: path("M6.158 4.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m8.095 5.115c.546-.616.546-1.056 0-1.672c-.539-.606-.919-1.339-.92-2.164c.001-.825.381-1.558.92-2.164a.999.999 0 1 1 1.494 1.328c-.202.228-.413.517-.414.836c.001.319.212.608.414.836c1.225 1.379 1.225 2.949 0 4.328a.999.999 0 1 1-1.494-1.328m5 0c.546-.616.546-1.056 0-1.672c-.539-.606-.919-1.339-.92-2.164c.001-.825.381-1.558.92-2.164a.999.999 0 1 1 1.494 1.328c-.202.228-.413.517-.414.836c.001.319.212.608.414.836c.539.606.919 1.339.92 2.164c-.001.825-.381 1.558-.92 2.164a.999.999 0 1 1-1.494-1.328M7.555 9.168l3 2a1 1 0 0 1-1.11 1.664l-1.974-1.316L6.477 14H13a1 1 0 0 1 .949.684l2 6a1.001 1.001 0 0 1-1.898.632L12.279 16H5a1 1 0 0 1-.928-1.371l2-5a1 1 0 0 1 .095-.183l.001-.001a1 1 0 0 1 1.387-.277M10 18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="x6cyjmb3e"/>`,
		"fallback": "coolicons:sauna-fill-round",
	});
}

export default Component;
