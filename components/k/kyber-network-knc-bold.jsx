import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pzucqfbem.css';
import '../../css/b/bnr71rbqc.css';
import '../../css/f/fzfmbz7vu.css';
import '../../css/n/ne6beenku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pzucqfbem"/><path class="bnr71rbqc"/><path class="fzfmbz7vu"/><path class="ne6beenku"/></g>`,
		"fallback": "fmicon:kyber-network-knc-bold",
	});
}

export default Component;
