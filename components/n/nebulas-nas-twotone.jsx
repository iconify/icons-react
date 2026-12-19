import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/f23_k6qhx.css';
import '../../css/g/gqwhykb_d.css';
import '../../css/i/ijf3p4brr.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="f23_k6qhx"/><path class="gqwhykb_d"/><path class="ijf3p4brr"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:nebulas-nas-twotone",
	});
}

export default Component;
