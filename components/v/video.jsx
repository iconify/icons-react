import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3f_0di9n.css';
import '../../css/q/qn5pn9o9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="p3f_0di9n"/><path class="qn5pn9o9t"/></g>`,
		"fallback": "nodo:video",
	});
}

export default Component;
