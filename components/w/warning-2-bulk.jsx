import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zbiz9tbfq.css';
import '../../css/n/nphye9j3p.css';
import '../../css/x/xmcbcbbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zbiz9tbfq"/><path class="nphye9j3p"/><path class="xmcbcbbmh"/></g>`,
		"fallback": "fmicon:warning-2-bulk",
	});
}

export default Component;
