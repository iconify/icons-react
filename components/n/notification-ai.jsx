import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/y/y5hgedbao.css';
import '../../css/u/uaok_txdi.css';
import '../../css/a/adji7pbdk.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="y5hgedbao"/><path class="uaok_txdi"/><path class="adji7pbdk"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:notification-ai",
	});
}

export default Component;
