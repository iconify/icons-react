import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k18eveboq.css';
import '../../css/y/yptuw06_e.css';
import '../../css/c/csu25ibol.css';
import '../../css/m/msm4q5bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k18eveboq"/><path class="yptuw06_e"/></g><path class="csu25ibol"/><path class="msm4q5bsy"/></g>`,
		"fallback": "fmicon:row-horizontal-duotone",
	});
}

export default Component;
