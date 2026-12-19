import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nvnbaebno.css';
import '../../css/d/dkrlzubvx.css';
import '../../css/k/k-ja9ji9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nvnbaebno"/><path class="dkrlzubvx"/><path class="k-ja9ji9y"/></g>`,
		"fallback": "fmicon:card-edit-bold",
	});
}

export default Component;
