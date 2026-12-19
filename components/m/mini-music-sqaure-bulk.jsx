import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1jhew_0y.css';
import '../../css/p/p4jbebs4d.css';
import '../../css/x/xeud8qb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z1jhew_0y"/><path class="p4jbebs4d"/><path class="xeud8qb7v"/></g>`,
		"fallback": "fmicon:mini-music-sqaure-bulk",
	});
}

export default Component;
