import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kpux_hbdl.css';
import '../../css/d/d90j_v_qj.css';
import '../../css/f/fmc8yisjk.css';
import '../../css/b/b8trq1biv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kpux_hbdl"/><path class="d90j_v_qj"/></g><path class="fmc8yisjk"/><path class="b8trq1biv"/></g>`,
		"fallback": "fmicon:civic-cvc-duotone",
	});
}

export default Component;
