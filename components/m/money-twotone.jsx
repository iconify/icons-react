import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/p/puqpoxbhj.css';
import '../../css/c/c7ass9but.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="puqpoxbhj"/><path class="c7ass9but"/></g>`,
		"fallback": "fmicon:money-twotone",
	});
}

export default Component;
