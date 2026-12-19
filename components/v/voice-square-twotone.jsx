import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ruhxnebwa.css';
import '../../css/b/b-o6p-byp.css';
import '../../css/h/hi5vngb_b.css';
import '../../css/q/qiksecb1p.css';
import '../../css/e/ep2xfrbrz.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ruhxnebwa"/><path class="b-o6p-byp"/><path class="hi5vngb_b"/><path class="qiksecb1p"/><path class="ep2xfrbrz"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:voice-square-twotone",
	});
}

export default Component;
