import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nxwmr8_hb.css';
import '../../css/v/vji2raccw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nxwmr8_hb"/><path class="vji2raccw"/></g>`,
		"fallback": "fmicon:save-add-bold",
	});
}

export default Component;
