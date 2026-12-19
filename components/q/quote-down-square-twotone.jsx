import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ip4texbog.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/f/f5xdw_9mw.css';
import '../../css/y/yg8iqfbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="ip4texbog"/><path class="i8qv5acvc"/><path class="f5xdw_9mw"/><path class="yg8iqfbjv"/></g></g>`,
		"fallback": "fmicon:quote-down-square-twotone",
	});
}

export default Component;
