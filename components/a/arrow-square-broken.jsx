import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fp2snc7nk.css';
import '../../css/c/c-xpxx_kp.css';
import '../../css/e/evvnd9bxw.css';
import '../../css/o/o_5_63b6a.css';
import '../../css/y/yagy_lh0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fp2snc7nk"/><path class="c-xpxx_kp"/><path class="evvnd9bxw"/><path class="o_5_63b6a"/><path class="yagy_lh0r"/></g>`,
		"fallback": "fmicon:arrow-square-broken",
	});
}

export default Component;
