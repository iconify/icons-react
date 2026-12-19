import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u1_-zqhqi.css';
import '../../css/f/fv00kp75v.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/u/u_26xobdc.css';
import '../../css/j/juuk1fbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="u1_-zqhqi"/><path class="fv00kp75v"/></g><path class="y-bm-6g9s"/><path class="u_26xobdc"/><path class="juuk1fbqu"/></g>`,
		"fallback": "fmicon:directbox-receive-twotone",
	});
}

export default Component;
