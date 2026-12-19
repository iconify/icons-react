import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iqmuvabvn.css';
import '../../css/c/cearpacqb.css';
import '../../css/p/psyt03b2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iqmuvabvn"/><path class="cearpacqb"/><path class="psyt03b2i"/></g>`,
		"fallback": "fmicon:3square-outline",
	});
}

export default Component;
