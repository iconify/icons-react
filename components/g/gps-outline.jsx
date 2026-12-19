import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e96udszav.css';
import '../../css/j/j55plsb8f.css';
import '../../css/l/lchi3kbkh.css';
import '../../css/x/xje_yvb_p.css';
import '../../css/f/figdlbb9k.css';
import '../../css/l/lgvu2jb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e96udszav"/><path class="j55plsb8f"/><path class="lchi3kbkh"/><path class="xje_yvb_p"/><path class="figdlbb9k"/><path class="lgvu2jb8c"/></g>`,
		"fallback": "fmicon:gps-outline",
	});
}

export default Component;
