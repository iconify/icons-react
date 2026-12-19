import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wgc-bccfz.css';
import '../../css/u/uvcdep5um.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wgc-bccfz"/><path class="uvcdep5um"/></g>`,
		"fallback": "fmicon:home-outline",
	});
}

export default Component;
