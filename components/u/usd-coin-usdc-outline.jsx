import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bdiciq7gt.css';
import '../../css/m/mnltsjtcs.css';
import '../../css/d/d-89ij07u.css';
import '../../css/q/qmnkylrsg.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bdiciq7gt"/><path class="mnltsjtcs"/><path class="d-89ij07u"/><path class="qmnkylrsg"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:usd-coin-usdc-outline",
	});
}

export default Component;
