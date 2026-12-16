import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yxzsskyhm.css';
import '../../css/b/bg-m6fblu.css';
import '../../css/m/m1lwi_beh.css';
import '../../css/p/p2wyskyny.css';
import '../../css/y/y00fqxbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yxzsskyhm"/><path class="bg-m6fblu wm-a"/><path class="m1lwi_beh wm-shadow"/><path class="p2wyskyny wm-k"/><path class="wm-a y00fqxbnk"/></g>`,
		"fallback": "withicons:dolphin-engrave",
	});
}

export default Component;
