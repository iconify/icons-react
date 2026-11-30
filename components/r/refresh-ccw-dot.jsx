import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tu1vc7bfc.css';
import '../../css/y/yyswytbkd.css';
import '../../css/b/bqih12bwn.css';
import '../../css/q/qb_upbbvc.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tu1vc7bfc"/><path class="yyswytbkd"/><path class="bqih12bwn"/><path class="qb_upbbvc"/><path class="cxjf4bc6z"/></g>`,
		"fallback": "kineticons:refresh-ccw-dot",
	});
}

export default Component;
