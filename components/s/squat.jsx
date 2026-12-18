import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k2aohn1ub.css';
import '../../css/r/rsda2cnkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k2aohn1ub"/><path class="rsda2cnkr"/></g>`,
		"fallback": "nodo:squat",
	});
}

export default Component;
