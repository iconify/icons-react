import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jz3nvr0ik.css';
import '../../css/q/qulaiutta.css';
import '../../css/x/x0lpu-blb.css';
import '../../css/e/eu8gjlb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="jz3nvr0ik"/><path class="qulaiutta"/><path class="x0lpu-blb"/><path class="eu8gjlb8t"/></g>`,
		"fallback": "fmicon:category-2",
	});
}

export default Component;
