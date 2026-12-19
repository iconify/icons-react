import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lmrk_mbpc.css';
import '../../css/t/t3pqq8bxf.css';
import '../../css/s/s06rdfphz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lmrk_mbpc"/><path class="t3pqq8bxf"/><path class="s06rdfphz"/></g>`,
		"fallback": "fmicon:ram-outline",
	});
}

export default Component;
