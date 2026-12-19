import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yc31a-r4p.css';
import '../../css/k/kyvw66bnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yc31a-r4p"/><path class="kyvw66bnf"/></g>`,
		"fallback": "fmicon:xrp-xrp-bold",
	});
}

export default Component;
