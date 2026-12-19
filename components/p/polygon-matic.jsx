import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cmhkcro7n.css';
import '../../css/g/glrz4pb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cmhkcro7n"/><path class="glrz4pb7j"/></g>`,
		"fallback": "fmicon:polygon-matic",
	});
}

export default Component;
