import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/jv6462b2v.css';
import '../../css/y/yt6ozshjs.css';
import '../../css/x/xj9rr9lvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="jv6462b2v"/><path class="yt6ozshjs"/><path class="xj9rr9lvk"/></g>`,
		"fallback": "biskit:battery-off",
	});
}

export default Component;
