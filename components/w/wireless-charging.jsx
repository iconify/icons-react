import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j7sepubxt.css';
import '../../css/u/ukrzc-t6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j7sepubxt"/><path class="ukrzc-t6s"/></g>`,
		"fallback": "nodo:wireless-charging",
	});
}

export default Component;
