import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jl4903ezj.css';
import '../../css/n/np42sgb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jl4903ezj"/><path class="np42sgb1h"/></g>`,
		"fallback": "nodo:prediction",
	});
}

export default Component;
