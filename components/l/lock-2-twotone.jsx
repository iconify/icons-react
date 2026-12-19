import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvcwjnbeg.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/f/f5e3j8z_l.css';
import '../../css/x/x9oeu1b1v.css';
import '../../css/q/qbbfvvz-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xvcwjnbeg"/><path class="k4k4exb0q"/><path class="f5e3j8z_l"/><path class="x9oeu1b1v"/><path class="qbbfvvz-o"/></g>`,
		"fallback": "fmicon:lock-2-twotone",
	});
}

export default Component;
