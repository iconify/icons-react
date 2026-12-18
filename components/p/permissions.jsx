import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6l9c_b_y.css';
import '../../css/u/uk55qvbnt.css';
import '../../css/d/d-gma2bjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6l9c_b_y"/><circle class="uk55qvbnt"/><path class="d-gma2bjf"/></g>`,
		"fallback": "nodo:permissions",
	});
}

export default Component;
