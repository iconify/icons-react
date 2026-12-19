import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uys4n6buq.css';
import '../../css/n/nkqgr5t4b.css';
import '../../css/p/pbcadnbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uys4n6buq"/><path class="nkqgr5t4b"/><path class="pbcadnbiu"/></g>`,
		"fallback": "fmicon:speedometer-outline",
	});
}

export default Component;
