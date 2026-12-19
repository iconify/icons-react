import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/f/f4a29yt8z.css';
import '../../css/f/fvhk4b86k.css';
import '../../css/z/zef1b5xha.css';
import '../../css/c/c6tb0ghmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="f4a29yt8z"/><path class="fvhk4b86k"/><path class="zef1b5xha"/><path class="c6tb0ghmn"/></g>`,
		"fallback": "fmicon:money-4-twotone",
	});
}

export default Component;
