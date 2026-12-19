import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j1-5r9bqm.css';
import '../../css/d/dvg-xcbmf.css';
import '../../css/n/nilki5bxk.css';
import '../../css/k/kv1bw57od.css';
import '../../css/t/tuoxgzbqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j1-5r9bqm"/><path class="dvg-xcbmf"/><path class="nilki5bxk"/><path class="kv1bw57od"/><path class="tuoxgzbqa"/></g>`,
		"fallback": "fmicon:wallet-money-outline",
	});
}

export default Component;
