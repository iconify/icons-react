import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lyoaxve_y.css';
import '../../css/o/of5t2_7mj.css';
import '../../css/j/j2yaqpb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lyoaxve_y"/><path class="of5t2_7mj"/><path class="j2yaqpb1b"/></g>`,
		"fallback": "fmicon:wind-2-twotone",
	});
}

export default Component;
