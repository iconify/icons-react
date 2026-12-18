import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qfrrc5bgz.css';
import '../../css/f/fbp-guopi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qfrrc5bgz"/><path class="fbp-guopi"/></g>`,
		"fallback": "nodo:hot-dog",
	});
}

export default Component;
