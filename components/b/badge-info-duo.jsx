import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yz5t_lfzs.css';
import '../../css/z/z46hwabmi.css';
import '../../css/h/hooc3vbcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k yz5t_lfzs"/><path class="wm-a z46hwabmi"/><path class="hooc3vbcx wm-k"/></g>`,
		"fallback": "withicons:badge-info-duo",
	});
}

export default Component;
