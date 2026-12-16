import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cc46ypban.css';
import '../../css/x/xzvv5ocpg.css';
import '../../css/j/jrnfr_b0f.css';
import '../../css/q/q3rc1srvw.css';
import '../../css/s/sava3rbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="cc46ypban wm-k"/><path class="wm-s xzvv5ocpg"/><path class="jrnfr_b0f wm-shadow"/><path class="q3rc1srvw wm-k"/><path class="sava3rbel wm-s"/></g>`,
		"fallback": "withicons:folder-pen-engrave",
	});
}

export default Component;
