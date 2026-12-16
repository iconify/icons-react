import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr2ju7bih.css';
import '../../css/v/vw5egxb6m.css';
import '../../css/u/ubtwd_xbm.css';
import '../../css/x/xvag892ti.css';
import '../../css/w/wfk1dw3gg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lr2ju7bih"/><path class="vw5egxb6m"/><path class="ubtwd_xbm wm-a"/><path class="wm-s xvag892ti"/><path class="wfk1dw3gg wm-s"/></g>`,
		"fallback": "withicons:ring-box-duo",
	});
}

export default Component;
