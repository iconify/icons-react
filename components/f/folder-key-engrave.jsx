import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x1s_k6b6x.css';
import '../../css/y/y_jfvcwtp.css';
import '../../css/l/l484bmbsu.css';
import '../../css/i/ib2427bqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k x1s_k6b6x"/><path class="wm-shadow y_jfvcwtp"/><path class="l484bmbsu wm-k"/><path class="ib2427bqn wm-a"/></g>`,
		"fallback": "withicons:folder-key-engrave",
	});
}

export default Component;
