import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wqb34_v9g.css';
import '../../css/i/iw7q94b6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wqb34_v9g"/><path class="iw7q94b6t"/></g>`,
		"fallback": "fmicon:home-3-outline",
	});
}

export default Component;
