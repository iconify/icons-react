import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/r/rdevm6uoq.css';
import '../../css/a/aaf7qvrdh.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="rdevm6uoq"/><path class="aaf7qvrdh"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:send-ai",
	});
}

export default Component;
