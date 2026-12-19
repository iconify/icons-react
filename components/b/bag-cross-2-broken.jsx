import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/leizxlbll.css';
import '../../css/r/riyb3jbgs.css';
import '../../css/p/p5_fhmn-u.css';
import '../../css/v/vveuxxayd.css';
import '../../css/k/k_1-i3kzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="leizxlbll"/><path class="riyb3jbgs"/><path class="p5_fhmn-u"/><path class="vveuxxayd"/><path class="k_1-i3kzn"/></g>`,
		"fallback": "fmicon:bag-cross-2-broken",
	});
}

export default Component;
