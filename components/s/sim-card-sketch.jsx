import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jx3g7zbss.css';
import '../../css/z/zm9yhv7kg.css';
import '../../css/a/aw6p91bnc.css';
import '../../css/y/ysyy5tbkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jx3g7zbss"/><path class="wm-a zm9yhv7kg"/><path class="aw6p91bnc wm-k"/><path class="wm-a ysyy5tbkp"/></g>`,
		"fallback": "withicons:sim-card-sketch",
	});
}

export default Component;
