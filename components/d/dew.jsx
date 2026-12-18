import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hyh7bwb4d.css';
import '../../css/j/jk5t12b4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hyh7bwb4d"/><path class="jk5t12b4n"/></g>`,
		"fallback": "nodo:dew",
	});
}

export default Component;
