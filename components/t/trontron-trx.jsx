import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r97h8k16t.css';
import '../../css/f/f3_npetiv.css';
import '../../css/h/her-pfbcg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="r97h8k16t"/><path class="f3_npetiv"/><path class="her-pfbcg"/></g>`,
		"fallback": "fmicon:trontron-trx",
	});
}

export default Component;
