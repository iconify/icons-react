import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/b/b1346o5jx.css';
import '../../css/t/tkaijhbsj.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="b1346o5jx"/></g><path class="tkaijhbsj"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:route-square-duotone",
	});
}

export default Component;
