import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m92sxujxm.css';
import '../../css/j/jl2tn1bar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m92sxujxm"/><path class="jl2tn1bar"/></g>`,
		"fallback": "fmicon:setting",
	});
}

export default Component;
