import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cpxbxhpwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cpxbxhpwx"/><line x1="17.32" x2="20.6" y1="8.27" y2="5.98"/><line x1="6.68" x2="3.4" y1="15.73" y2="18.02"/></g>`,
		"fallback": "nodo:rolling-pin",
	});
}

export default Component;
