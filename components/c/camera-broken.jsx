import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfvhjjntp.css';
import '../../css/d/d2l9grwsm.css';
import '../../css/m/madytibec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pfvhjjntp"/><path class="d2l9grwsm"/><path class="madytibec"/></g>`,
		"fallback": "fmicon:camera-broken",
	});
}

export default Component;
