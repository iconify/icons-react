import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xqi2kobzr.css';
import '../../css/b/b8h5-lbtn.css';
import '../../css/g/g56c_rbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xqi2kobzr"/><path class="b8h5-lbtn"/><path class="g56c_rbjd"/></g>`,
		"fallback": "fmicon:text-underline-bulk",
	});
}

export default Component;
