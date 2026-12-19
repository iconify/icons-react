import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xqi2kobzr.css';
import '../../css/x/xf1xszbqg.css';
import '../../css/n/n5e2brirz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xqi2kobzr"/><path class="xf1xszbqg"/><path class="n5e2brirz"/></g>`,
		"fallback": "fmicon:smallcaps-bulk",
	});
}

export default Component;
