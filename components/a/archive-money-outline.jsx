import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/c/co5euxbse.css';
import '../../css/g/gfu6iccwu.css';
import '../../css/x/xfwwwjnjs.css';
import '../../css/b/bqa6fjbhl.css';
import '../../css/n/n2gl_mbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="co5euxbse"/><path class="gfu6iccwu"/><path class="xfwwwjnjs"/><path class="bqa6fjbhl"/><path class="n2gl_mbtp"/></g>`,
		"fallback": "fmicon:archive-money-outline",
	});
}

export default Component;
