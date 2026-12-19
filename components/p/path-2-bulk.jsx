import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bcor9nb5n.css';
import '../../css/k/ks9qpcccz.css';
import '../../css/u/uq9wtxb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bcor9nb5n"/><path class="ks9qpcccz"/><path class="uq9wtxb6w"/></g>`,
		"fallback": "fmicon:path-2-bulk",
	});
}

export default Component;
