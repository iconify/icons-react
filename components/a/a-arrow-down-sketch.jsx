import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l9wglxbrj.css';
import '../../css/w/wpaxp6bbz.css';
import '../../css/n/ni-hqhbri.css';
import '../../css/s/sk66j2qsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="l9wglxbrj wm-k"/><path class="wm-a wpaxp6bbz"/><path class="ni-hqhbri wm-k"/><path class="sk66j2qsw wm-a"/></g>`,
		"fallback": "withicons:a-arrow-down-sketch",
	});
}

export default Component;
