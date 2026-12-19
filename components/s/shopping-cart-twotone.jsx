import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/voe2mpb7y.css';
import '../../css/r/r1sgylbjy.css';
import '../../css/c/cpezrsbaz.css';
import '../../css/j/jr_q0ybcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="voe2mpb7y"/><path class="r1sgylbjy"/><path class="cpezrsbaz"/><path class="jr_q0ybcz"/></g>`,
		"fallback": "fmicon:shopping-cart-twotone",
	});
}

export default Component;
