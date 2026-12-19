import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgex-1q2x.css';
import '../../css/r/rkfae2wlq.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pp0iqkblu.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgex-1q2x"/><path class="rkfae2wlq"/><g class="n52mgrb1s"><path class="pp0iqkblu"/><path class="ou8_i9boj"/></g></g>`,
		"fallback": "fmicon:ship-twotone",
	});
}

export default Component;
