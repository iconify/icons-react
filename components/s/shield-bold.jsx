import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y2xmly4fe.css';
import '../../css/l/l44az_7nd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y2xmly4fe"/><path class="l44az_7nd"/></g>`,
		"fallback": "fmicon:shield-bold",
	});
}

export default Component;
