import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h0r475jat.css';
import '../../css/j/jz3nvr0ik.css';
import '../../css/e/e-1471z6u.css';
import '../../css/q/qulaiutta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="h0r475jat"/><path class="jz3nvr0ik"/><path class="e-1471z6u"/><path class="qulaiutta"/></g>`,
		"fallback": "fmicon:category-twotone",
	});
}

export default Component;
