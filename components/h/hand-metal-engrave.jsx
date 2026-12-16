import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p4kpubd1n.css';
import '../../css/y/yfl0vdrcy.css';
import '../../css/l/l82b48b_t.css';
import '../../css/f/fro27xbky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p4kpubd1n"/><path class="wm-shadow yfl0vdrcy"/><path class="l82b48b_t"/><path class="fro27xbky"/></g>`,
		"fallback": "withicons:hand-metal-engrave",
	});
}

export default Component;
