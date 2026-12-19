import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wx_pnib3k.css';
import '../../css/q/qgukbdc7i.css';
import '../../css/r/rf_0579fc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wx_pnib3k"/><path class="qgukbdc7i"/><path class="rf_0579fc"/></g>`,
		"fallback": "fmicon:message-add-2-outline",
	});
}

export default Component;
