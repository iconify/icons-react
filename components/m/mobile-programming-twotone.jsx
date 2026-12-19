import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtnvezvbm.css';
import '../../css/r/rg3hw0bbj.css';
import '../../css/t/tl-64qdfm.css';
import '../../css/u/ud44qwbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vtnvezvbm"/><path class="rg3hw0bbj"/><path class="tl-64qdfm"/><path class="ud44qwbud"/></g>`,
		"fallback": "fmicon:mobile-programming-twotone",
	});
}

export default Component;
