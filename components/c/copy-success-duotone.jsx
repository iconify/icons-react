import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/q5ung9bzg.css';
import '../../css/g/g3lbebcvs.css';
import '../../css/a/a_1kfzbdo.css';
import '../../css/x/xnhep4_ct.css';
import '../../css/v/vvhppabco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="q5ung9bzg"/><path class="g3lbebcvs"/></g><path class="a_1kfzbdo"/><path class="xnhep4_ct"/><path class="vvhppabco"/></g>`,
		"fallback": "fmicon:copy-success-duotone",
	});
}

export default Component;
