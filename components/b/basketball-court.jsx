import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/u/uqyo-djou.css';
import '../../css/i/i-ubui1gr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><path class="uqyo-djou"/><path class="i-ubui1gr"/></g>`,
		"fallback": "nodo:basketball-court",
	});
}

export default Component;
