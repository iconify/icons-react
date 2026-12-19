import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xn4zvpbmt.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xn4zvpbmt"/><path class="dv6re0b-t"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:add-square",
	});
}

export default Component;
