import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e8z85fbbl.css';
import '../../css/y/ytf5vu8ku.css';
import '../../css/h/hpzzwhbfu.css';
import '../../css/s/sqh3c50mp.css';
import '../../css/s/sfryzzoev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="e8z85fbbl wm-k"/><path class="wm-a ytf5vu8ku"/><path class="hpzzwhbfu wm-shadow"/><path class="sqh3c50mp wm-k"/><path class="sfryzzoev wm-a"/></g>`,
		"fallback": "withicons:wallet-minimal-engrave",
	});
}

export default Component;
