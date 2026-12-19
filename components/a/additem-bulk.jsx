import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qcsabrskz.css';
import '../../css/t/tjwfc4pxc.css';
import '../../css/f/fo40ceb0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qcsabrskz"/><path class="tjwfc4pxc"/><path class="fo40ceb0x"/></g>`,
		"fallback": "fmicon:additem-bulk",
	});
}

export default Component;
