import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1acnobav.css';
import '../../css/g/g546ch_1n.css';
import '../../css/o/ov3qpeb1f.css';
import '../../css/x/xn4zvpbmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k1acnobav"/><path class="g546ch_1n"/><path class="ov3qpeb1f"/><path class="xn4zvpbmt"/></g>`,
		"fallback": "fmicon:link-broken",
	});
}

export default Component;
