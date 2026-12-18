import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yna74mnhm.css';
import '../../css/o/o5__hii-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yna74mnhm"/><circle class="o5__hii-l"/></g>`,
		"fallback": "nodo:object-detection",
	});
}

export default Component;
