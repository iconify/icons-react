import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/arkmrow5g.css';
import '../../css/w/wcu83dbud.css';
import '../../css/v/vnptxpimu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="arkmrow5g"/><path class="wcu83dbud"/><path class="vnptxpimu"/></g>`,
		"fallback": "fmicon:sidebar-top-bulk",
	});
}

export default Component;
