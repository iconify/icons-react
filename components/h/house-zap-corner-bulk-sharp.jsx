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

.leqthpl0i {
  d: path("M18.414 17H20a1.002 1.002 0 0 1 .707 1.707l-3 3a.999.999 0 1 1-1.414-1.414L17.586 19H16a1.002 1.002 0 0 1-.707-1.707l3-3a.999.999 0 1 1 1.414 1.414Z");
}

.xsyho9b1a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7a1.002 1.002 0 0 1-.205 1.644l-2.629 1.341l-.046.022c-.337.15-.644.36-.904.621l-3 3A3.01 3.01 0 0 0 13.166 19l.562 1.684A1.002 1.002 0 0 1 12.779 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="xsyho9b1a"/><path class="leqthpl0i"/></g>`,
		"fallback": "coolicons:house-zap-corner-bulk-sharp",
	});
}

export default Component;
