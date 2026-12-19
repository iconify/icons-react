import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/y/yrr6fda2q.css';
import '../../css/e/edoqglozm.css';
import '../../css/j/jiahkwboi.css';
import '../../css/b/b4nw8q7qn.css';
import '../../css/l/lw8kxf6zf.css';
import '../../css/h/ho9olmb9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="yrr6fda2q"/><path class="edoqglozm"/><path class="jiahkwboi"/><path class="b4nw8q7qn"/><path class="lw8kxf6zf"/><path class="ho9olmb9o"/></g>`,
		"fallback": "fmicon:setting-3-outline",
	});
}

export default Component;
