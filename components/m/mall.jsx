import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbzn6kb3j.css';
import '../../css/k/k56hmdbde.css';
import '../../css/q/q1ic_tb0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bbzn6kb3j"/><path class="k56hmdbde"/><path class="q1ic_tb0f"/></g>`,
		"fallback": "nodo:mall",
	});
}

export default Component;
