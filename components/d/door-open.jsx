import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/po8mpjbfx.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/j/jw__o66zt.css';
import '../../css/w/wxcanm_sg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="po8mpjbfx"/><path class="xc-pvggcc"/><path class="jw__o66zt"/><path class="wxcanm_sg"/></g>`,
		"fallback": "kubai-line:door-open",
	});
}

export default Component;
