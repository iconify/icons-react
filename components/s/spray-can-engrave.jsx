import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t_6t_vekd.css';
import '../../css/k/kfw-q6bxh.css';
import '../../css/l/lneomjb0u.css';
import '../../css/h/h8kxcsjqy.css';
import '../../css/g/g8fb0scui.css';
import '../../css/t/tvax7rbba.css';
import '../../css/b/bd2ta-ytr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="t_6t_vekd wm-k"/><path class="kfw-q6bxh wm-a"/><path class="lneomjb0u wm-s"/><path class="h8kxcsjqy wm-shadow"/><path class="g8fb0scui wm-k"/><path class="tvax7rbba wm-a"/><path class="bd2ta-ytr wm-s"/></g>`,
		"fallback": "withicons:spray-can-engrave",
	});
}

export default Component;
