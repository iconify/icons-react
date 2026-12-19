import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qgm4uab3x.css';
import '../../css/p/p9c16nh-b.css';
import '../../css/d/dikuhx-ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qgm4uab3x"/><path class="p9c16nh-b"/><path class="dikuhx-ch"/></g>`,
		"fallback": "fmicon:mobile-programming-bulk",
	});
}

export default Component;
