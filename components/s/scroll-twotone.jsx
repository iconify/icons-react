import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/w/wsfxb2bji.css';
import '../../css/i/iss9oycmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="wsfxb2bji"/><path class="iss9oycmc"/></g>`,
		"fallback": "fmicon:scroll-twotone",
	});
}

export default Component;
