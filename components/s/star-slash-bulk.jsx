import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w4oa563aj.css';
import '../../css/n/nf4gb9vav.css';
import '../../css/s/syvq9ibwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w4oa563aj"/><path class="nf4gb9vav"/><path class="syvq9ibwu"/></g>`,
		"fallback": "fmicon:star-slash-bulk",
	});
}

export default Component;
