import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qup9j5b1v.css';
import '../../css/o/o2l84x_ur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qup9j5b1v"/><line x1="8" x2="15" y1="8.25" y2="8.25"/><line x1="8" x2="15" y1="11.75" y2="11.75"/><path class="o2l84x_ur"/></g>`,
		"fallback": "nodo:swimming-pool",
	});
}

export default Component;
