import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/v/v976vqbai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="jl2tn1bar"/><path class="v976vqbai"/></g>`,
		"fallback": "fmicon:setting-2",
	});
}

export default Component;
