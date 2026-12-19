import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yk_ob81fc.css';
import '../../css/j/jb44dovrd.css';
import '../../css/x/x7edwmc1t.css';
import '../../css/r/r7unn7vbo.css';
import '../../css/d/d-mlnlblx.css';
import '../../css/t/t_rlr9bkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yk_ob81fc"/><path class="jb44dovrd"/><path class="x7edwmc1t"/></g><path class="r7unn7vbo"/><path class="d-mlnlblx"/><path class="t_rlr9bkm"/></g>`,
		"fallback": "fmicon:wind-2-duotone",
	});
}

export default Component;
