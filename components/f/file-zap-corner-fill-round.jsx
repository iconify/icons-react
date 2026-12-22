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
		"content": `<style>.tnr6ogbxh {
  fill: currentColor;
  d: path("M20 9v2a1 1 0 0 1-1 1h-.008a3 3 0 0 0-2.117.875l-3 3A3.01 3.01 0 0 0 13.166 19l.562 1.684A1.002 1.002 0 0 1 12.779 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9m-7-5v2a2 2 0 0 0 2 2h2Zm6.707 11.707L18.414 17H20a1.002 1.002 0 0 1 .707 1.707l-3 3a.999.999 0 1 1-1.414-1.414L17.586 19H16a1.002 1.002 0 0 1-.707-1.707l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><path class="tnr6ogbxh"/>`,
		"fallback": "coolicons:file-zap-corner-fill-round",
	});
}

export default Component;
