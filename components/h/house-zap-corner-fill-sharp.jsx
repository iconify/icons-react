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
		"content": `<style>.zq51o7bgu {
  fill: currentColor;
  d: path("m12.659 2.247l8 7a1.002 1.002 0 0 1-.205 1.644l-2.629 1.341l-.046.022c-.337.15-.644.36-.904.621l-3 3A3.01 3.01 0 0 0 13.166 19l.562 1.684A1.002 1.002 0 0 1 12.779 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0m7.048 13.46L18.414 17H20a1.002 1.002 0 0 1 .707 1.707l-3 3a.999.999 0 1 1-1.414-1.414L17.586 19H16a1.002 1.002 0 0 1-.707-1.707l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><path class="zq51o7bgu"/>`,
		"fallback": "coolicons:house-zap-corner-fill-sharp",
	});
}

export default Component;
