import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nr63slb4c.css';
import '../../css/l/lmrjkfuqd.css';
import '../../css/i/inzi8q0uu.css';
import '../../css/z/zk-kbvbkd.css';
import '../../css/n/nba869hdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nr63slb4c"/><path class="lmrjkfuqd wm-k"/><path class="inzi8q0uu wm-s"/><path class="wm-k zk-kbvbkd"/><path class="nba869hdl wm-s"/></g>`,
		"fallback": "withicons:ticket-check-sketch",
	});
}

export default Component;
