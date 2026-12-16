import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bd0hqhbht.css';
import '../../css/c/chmpg6qsk.css';
import '../../css/y/yy6dr2b9g.css';
import '../../css/n/nh27yvbeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bd0hqhbht wm-k"/><path class="chmpg6qsk wm-shadow"/><path class="wm-k yy6dr2b9g"/><path class="nh27yvbeu wm-a"/></g>`,
		"fallback": "withicons:elephant-engrave",
	});
}

export default Component;
