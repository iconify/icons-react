import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d_qik6irh.css';
import '../../css/j/jjq8ek0hf.css';
import '../../css/u/ucytbib7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d_qik6irh"/><circle class="jjq8ek0hf"/><path class="ucytbib7c"/></g>`,
		"fallback": "nodo:lasso",
	});
}

export default Component;
