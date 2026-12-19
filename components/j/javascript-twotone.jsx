import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rkken_pys.css';
import '../../css/w/wfq3ucb6k.css';
import '../../css/z/zkh-5gb1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rkken_pys"/><path class="wfq3ucb6k"/><path class="zkh-5gb1f"/></g>`,
		"fallback": "fmicon:javascript-twotone",
	});
}

export default Component;
