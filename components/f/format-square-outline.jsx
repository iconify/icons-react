import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cl7a8823v.css';
import '../../css/b/b1bl0kb_x.css';
import '../../css/j/jdw48ib2q.css';
import '../../css/e/eqg-sts4v.css';
import '../../css/m/mkc_r7bqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cl7a8823v"/><path class="b1bl0kb_x"/><path class="jdw48ib2q"/><path class="eqg-sts4v"/><path class="mkc_r7bqq"/></g>`,
		"fallback": "fmicon:format-square-outline",
	});
}

export default Component;
