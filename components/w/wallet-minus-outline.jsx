import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/up58dw-cv.css';
import '../../css/c/c-u6l208e.css';
import '../../css/l/l5civfbzq.css';
import '../../css/t/tbiyxbcpv.css';
import '../../css/t/t8j4sib1d.css';
import '../../css/g/gh2b-xbjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="up58dw-cv"/><path class="c-u6l208e"/><path class="l5civfbzq"/><path class="tbiyxbcpv"/><path class="t8j4sib1d"/><path class="gh2b-xbjs"/></g>`,
		"fallback": "fmicon:wallet-minus-outline",
	});
}

export default Component;
