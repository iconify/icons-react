import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/l/lg47l1-5i.css';
import '../../css/e/ezgx-ub4c.css';
import '../../css/z/zrqj0obvi.css';
import '../../css/n/nn1o1mb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="lg47l1-5i"/><path class="ezgx-ub4c"/><path class="zrqj0obvi"/><path class="nn1o1mb1b"/></g>`,
		"fallback": "fmicon:grid-1-outline",
	});
}

export default Component;
