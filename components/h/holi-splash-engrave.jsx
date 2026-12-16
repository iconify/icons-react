import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zmxg24fwr.css';
import '../../css/n/na32hq9ss.css';
import '../../css/o/o0nz47bpi.css';
import '../../css/r/rdw3zdb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k zmxg24fwr"/><path class="na32hq9ss wm-shadow"/><path class="o0nz47bpi wm-k"/><path class="rdw3zdb2m wm-s"/></g>`,
		"fallback": "withicons:holi-splash-engrave",
	});
}

export default Component;
