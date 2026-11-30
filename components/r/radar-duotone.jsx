import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c3wdyuq8y.css';
import '../../css/n/n-k0pfbqb.css';
import '../../css/n/n82o2bjme.css';
import '../../css/h/hbfik-i2e.css';
import '../../css/d/d_zw_fy9l.css';
import '../../css/i/i_5u1rbgy.css';
import '../../css/w/wzbtc512b.css';
import '../../css/c/cevhiwuqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c3wdyuq8y"/><path class="n-k0pfbqb"/><path class="n82o2bjme"/><path class="hbfik-i2e"/><path class="d_zw_fy9l"/><path class="i_5u1rbgy"/><path class="wzbtc512b"/><path class="cevhiwuqt"/></g>`,
		"fallback": "kineticons:radar-duotone",
	});
}

export default Component;
