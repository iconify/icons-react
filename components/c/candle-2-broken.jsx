import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cvw9wybcl.css';
import '../../css/y/y6s51bc8f.css';
import '../../css/u/ue8ubutjq.css';
import '../../css/l/lqwb1_lkw.css';
import '../../css/f/f8_uontbz.css';
import '../../css/v/v--tvqo9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cvw9wybcl"/><path class="y6s51bc8f"/><path class="ue8ubutjq"/><path class="lqwb1_lkw"/><path class="f8_uontbz"/><path class="v--tvqo9y"/></g>`,
		"fallback": "fmicon:candle-2-broken",
	});
}

export default Component;
