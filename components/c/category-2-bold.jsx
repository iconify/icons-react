import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t1ecn768u.css';
import '../../css/m/m8uxe1-oq.css';
import '../../css/x/xh_lddbwa.css';
import '../../css/o/oz2obk8pz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t1ecn768u"/><path class="m8uxe1-oq"/><path class="xh_lddbwa"/><path class="oz2obk8pz"/></g>`,
		"fallback": "fmicon:category-2-bold",
	});
}

export default Component;
