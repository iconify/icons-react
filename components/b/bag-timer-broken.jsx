import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/leizxlbll.css';
import '../../css/v/vfrcprbhm.css';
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
		"content": `<g class="j7fmnlb4r"><path class="leizxlbll"/><path class="vfrcprbhm"/><path class="vveuxxayd"/><path class="k_1-i3kzn"/></g>`,
		"fallback": "fmicon:bag-timer-broken",
	});
}

export default Component;
