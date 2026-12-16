import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/izjeyxbcz.css';
import '../../css/w/w0uc69bon.css';
import '../../css/p/p4y9m-_vh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="izjeyxbcz wm-k"/><path class="w0uc69bon wm-k"/><path class="p4y9m-_vh wm-a"/></g>`,
		"fallback": "withicons:signal-zero-sketch",
	});
}

export default Component;
