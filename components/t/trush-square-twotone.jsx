import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/sh6xgxfwm.css';
import '../../css/t/tm7vzzu-q.css';
import '../../css/v/vxghgqbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="sh6xgxfwm"/><path class="tm7vzzu-q"/><path class="vxghgqbog"/></g></g>`,
		"fallback": "fmicon:trush-square-twotone",
	});
}

export default Component;
