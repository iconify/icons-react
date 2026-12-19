import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qdvmtvbse.css';
import '../../css/w/woydhab8s.css';
import '../../css/f/fkjxyz0ew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qdvmtvbse"/><path class="woydhab8s"/><path class="fkjxyz0ew"/></g>`,
		"fallback": "fmicon:music-bulk",
	});
}

export default Component;
