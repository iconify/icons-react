import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/we0auwbee.css';
import '../../css/n/no60orxcr.css';
import '../../css/v/vchqj1bxr.css';
import '../../css/w/wpc2glb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="we0auwbee"/><path class="no60orxcr"/><path class="vchqj1bxr"/><path class="wpc2glb0l"/></g>`,
		"fallback": "fmicon:ui8-bold",
	});
}

export default Component;
