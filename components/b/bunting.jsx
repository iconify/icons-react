import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uzgunhu3t.css';
import '../../css/q/qfj5xxbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uzgunhu3t"/><path class="qfj5xxbgd"/></g>`,
		"fallback": "nodo:bunting",
	});
}

export default Component;
