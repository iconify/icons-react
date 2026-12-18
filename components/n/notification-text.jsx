import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/y/y5hgedbao.css';
import '../../css/u/uaok_txdi.css';
import '../../css/y/y9yqvhb3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="j9oibyb_g"/><path class="y5hgedbao"/><path class="uaok_txdi"/><path class="y9yqvhb3r"/></g>`,
		"fallback": "biskit:notification-text",
	});
}

export default Component;
