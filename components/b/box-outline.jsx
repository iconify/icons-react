import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ywj8u5yiz.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/i/ipcu0pn0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ywj8u5yiz"/><path class="mpq9yab4s"/><path class="ipcu0pn0q"/></g>`,
		"fallback": "fmicon:box-outline",
	});
}

export default Component;
