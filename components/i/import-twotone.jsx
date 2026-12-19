import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l-ps64z6f.css';
import '../../css/l/l0lmomi-d.css';
import '../../css/t/t39c5ebio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="l-ps64z6f"/><path class="l0lmomi-d"/></g><path class="t39c5ebio"/></g>`,
		"fallback": "fmicon:import-twotone",
	});
}

export default Component;
