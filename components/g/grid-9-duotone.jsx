import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r5wht8boq.css';
import '../../css/z/z1-1ytb1l.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/f/f1xqzkk3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r5wht8boq"/><path class="z1-1ytb1l"/></g><path class="g7faa2bnd"/><path class="f1xqzkk3e"/></g>`,
		"fallback": "fmicon:grid-9-duotone",
	});
}

export default Component;
