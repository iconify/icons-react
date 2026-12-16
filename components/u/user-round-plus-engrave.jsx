import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lnxtzxh1a.css';
import '../../css/p/p5vicub1t.css';
import '../../css/i/itpnk2ley.css';
import '../../css/o/ol60j4fmr.css';
import '../../css/f/f86q_5yiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="lnxtzxh1a wm-k"/><path class="p5vicub1t wm-s"/><path class="itpnk2ley wm-shadow"/><path class="ol60j4fmr wm-k"/><path class="f86q_5yiw wm-s"/></g>`,
		"fallback": "withicons:user-round-plus-engrave",
	});
}

export default Component;
