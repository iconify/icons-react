import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bagjn6nnq.css';
import '../../css/y/ylz5aut-d.css';
import '../../css/a/a_iqcq3nv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bagjn6nnq"/><path class="ylz5aut-d"/><path class="a_iqcq3nv"/></g>`,
		"fallback": "fmicon:unlimited-bulk",
	});
}

export default Component;
