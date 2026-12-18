import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_bcegbvt.css';
import '../../css/c/c4a3anb_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q_bcegbvt"/><path class="c4a3anb_j"/></g>`,
		"fallback": "nodo:shopping-bag-shield",
	});
}

export default Component;
