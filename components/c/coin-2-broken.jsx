import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/exfloshuv.css';
import '../../css/d/dus_6_b1z.css';
import '../../css/w/w6ob0gbti.css';
import '../../css/t/tyo1q-bgh.css';
import '../../css/v/vx36rhbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="exfloshuv"/><path class="dus_6_b1z"/><path class="w6ob0gbti"/><path class="tyo1q-bgh"/><path class="vx36rhbka"/></g>`,
		"fallback": "fmicon:coin-2-broken",
	});
}

export default Component;
