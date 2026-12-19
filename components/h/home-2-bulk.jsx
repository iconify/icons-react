import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u7cso5tns.css';
import '../../css/w/wgc-bccfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u7cso5tns"/><path class="wgc-bccfz"/></g>`,
		"fallback": "fmicon:home-2-bulk",
	});
}

export default Component;
