import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/husfncb-r.css';
import '../../css/a/anvpnzbjx.css';
import '../../css/z/zpxju1l1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="husfncb-r"/><path class="anvpnzbjx wm-shadow"/><path class="zpxju1l1l"/></g>`,
		"fallback": "withicons:signal-zero-engrave",
	});
}

export default Component;
