import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyg7mab8v.css';
import '../../css/r/rkfae2wlq.css';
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
		"content": `<g class="hntgybcog"><path class="jyg7mab8v"/><path class="rkfae2wlq"/><path class="pp0iqkblu"/><path class="ou8_i9boj"/></g>`,
		"fallback": "fmicon:ship-broken",
	});
}

export default Component;
